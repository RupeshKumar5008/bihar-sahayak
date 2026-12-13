from __future__ import annotations

import re
from typing import Literal

import os
import json
from urllib.error import URLError
from urllib.request import urlopen

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

production = os.getenv("APP_ENV", "development").lower() == "production"
app = FastAPI(
    title="Bihar Sahayak Guidance API",
    version="0.1.0",
    docs_url=None if production else "/docs",
    redoc_url=None if production else "/redoc",
    openapi_url=None if production else "/openapi.json",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

CATALOG = [
    {"slug": "residence-certificate", "title": "Residence certificate", "hi": "आवासीय प्रमाण पत्र", "keys": ("residence", "residential", "address", "आवास", "निवास", "पता", "domicile")},
    {"slug": "caste-certificate", "title": "Caste certificate", "hi": "जाति प्रमाण पत्र", "keys": ("caste", "जाति", "अनुसूचित जाति", "अनुसूचित जनजाति", "पिछड़ा वर्ग")},
    {"slug": "income-certificate", "title": "Income certificate", "hi": "आय प्रमाण पत्र", "keys": ("income", "आय", "कमाई")},
    {"slug": "character-certificate", "title": "Character certificate", "hi": "चरित्र प्रमाण पत्र", "keys": ("character", "police", "चरित्र", "पुलिस")},
    {"slug": "ration-card", "title": "Ration card", "hi": "राशन कार्ड", "keys": ("ration", "food", "राशन")},
    {"slug": "land-records", "title": "Land records & mutation", "hi": "भूमि अभिलेख और दाखिल-खारिज", "keys": ("land", "mutation", "jamabandi", "भूमि", "जमाबंदी", "दाखिल")},
    {"slug": "aadhaar-services", "title": "Aadhaar card services", "hi": "आधार कार्ड सेवाएँ", "url": "https://uidai.gov.in/en/my-aadhaar", "keys": ("aadhaar", "aadhar", "adhar", "uidai", "आधार", "आधार कार्ड")},
]
OFFICIAL_URL = "https://serviceonline.bihar.gov.in/"
CATALOG_API_URL = os.getenv("CATALOG_API_URL", "http://localhost:8080/api/v1/services")


def current_catalog() -> list[dict]:
    """Read service titles and URLs from the same backend list shown in the UI."""
    try:
        with urlopen(CATALOG_API_URL, timeout=1.5) as response:
            services = json.loads(response.read().decode("utf-8"))
        hints_by_slug = {item["slug"]: item.get("keys", ()) for item in CATALOG}
        return [
            {**service, "keys": tuple(hints_by_slug.get(service.get("slug"), ())) }
            for service in services
            if isinstance(service, dict) and service.get("slug")
        ]
    except (OSError, ValueError, URLError):
        return CATALOG


class Question(BaseModel):
    question: str = Field(min_length=1, max_length=1000)
    language: Literal["en", "hi"] = "en"


class Guidance(BaseModel):
    message: str
    matches: list[str]
    source_url: str


@app.get("/health")
def health():
    return {"status": "UP", "service": "bihar-sahayak-guidance"}


@app.post("/api/v1/assistant/query", response_model=Guidance)
def answer(payload: Question) -> Guidance:
    normalized = payload.question.casefold()
    normalized = re.sub(r"\s+", " ", normalized).strip()
    matches = [
        item for item in current_catalog()
        if any(key.casefold() in normalized for key in (item.get("title", ""), item.get("hi", ""), *item["keys"]))
    ]
    if matches:
        labels = ", ".join(item["title"] if payload.language == "en" else item["hi"] for item in matches[:3])
        if payload.language == "hi":
            message = f"इन सेवाओं के लिए आधिकारिक जानकारी मिली: {labels}। आवेदन की मौजूदा शर्तें और दस्तावेज़ बिहार सेवा पोर्टल पर जाँचें।"
        else:
            message = f"These services may match your question: {labels}. Check the current requirements and documents on Bihar’s official service portal."
        return Guidance(message=message, matches=[item["slug"] for item in matches[:3]], source_url=matches[0].get("url", OFFICIAL_URL))

    if payload.language == "hi":
        message = "मैं उपलब्ध सरकारी सेवा सूची में इसका मिलान नहीं कर पाया। कृपया सेवा का नाम बताएं या सूची देखें। यहाँ आधार नंबर, OTP या पासवर्ड न भेजें।"
    else:
        message = "I couldn’t match that to a service in the current guide. Try a service name or browse the list. Don’t share Aadhaar numbers, OTPs or passwords here."
    return Guidance(message=message, matches=[], source_url=OFFICIAL_URL)
