package com.biharsahayak.backend.services;

import java.sql.Date;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Service;

@Service
public class ServiceCatalog implements ApplicationRunner {
    private static final String RTPS = "https://serviceonline.bihar.gov.in/";
    private static final LocalDate SOURCE_CHECKED = LocalDate.of(2026, 12, 13);
    private static final RowMapper<ServiceInfo> ROW_MAPPER = ServiceCatalog::mapRow;

    private final JdbcTemplate jdbc;

    public ServiceCatalog(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    @Override
    public void run(ApplicationArguments args) { seedCatalog(); }

    public List<ServiceInfo> all() {
        return jdbc.query("SELECT * FROM service_guides ORDER BY title", ROW_MAPPER);
    }

    public Optional<ServiceInfo> bySlug(String slug) {
        return jdbc.query("SELECT * FROM service_guides WHERE slug = ?", ROW_MAPPER, slug).stream().findFirst();
    }

    private void seedCatalog() {
        List<ServiceInfo> seed = List.of(
            service("residence-certificate", "CERTIFICATES", "home", "Residence certificate", "आवासीय प्रमाण पत्र",
                "Find the official Bihar RTPS route for applying for a residence certificate.", "बिहार में आवासीय प्रमाण पत्र के लिए आधिकारिक RTPS आवेदन मार्ग देखें।",
                "Bihar ServicePlus lists residence certificates at block, sub-division and district levels. Choose the level shown for your service and jurisdiction on the official portal.", "बिहार सर्विसप्लस पर आवासीय प्रमाण पत्र के लिए प्रखंड, अनुमंडल और जिला स्तर के विकल्प हैं। अपने क्षेत्र और ज़रूरत के अनुसार सही स्तर आधिकारिक पोर्टल पर चुनें।",
                List.of("Open Bihar ServicePlus and choose the residence certificate service.", "Check the applicant manual and current document list before you begin.", "Submit through the official portal or get help at an RTPS counter / CSC.", "Save your acknowledgement to check application progress."),
                List.of("बिहार सर्विसप्लस खोलें और आवासीय प्रमाण पत्र सेवा चुनें।", "आवेदन से पहले नागरिक निर्देशिका और दस्तावेज़ों की मौजूदा सूची देखें।", "आधिकारिक पोर्टल से आवेदन करें या RTPS काउंटर / CSC पर सहायता लें।", "आवेदन की स्थिति देखने के लिए पावती सुरक्षित रखें।"), RTPS),
            service("caste-certificate", "CERTIFICATES", "badge", "Caste certificate", "जाति प्रमाण पत्र",
                "Get started with the official Bihar RTPS application route.", "बिहार RTPS पोर्टल पर जाति प्रमाण पत्र के आवेदन की शुरुआत करें।",
                "Bihar ServicePlus lists caste certificates at block, sub-division and district levels. The right level and documents can depend on the service and jurisdiction.", "बिहार सर्विसप्लस पर जाति प्रमाण पत्र के लिए प्रखंड, अनुमंडल और जिला स्तर के विकल्प हैं। सही स्तर और दस्तावेज़ सेवा तथा क्षेत्र पर निर्भर हो सकते हैं।",
                List.of("Open Bihar ServicePlus and choose the caste certificate service.", "Review the applicant manual and current document list.", "Submit through the official portal or get help at an RTPS counter / CSC.", "Keep the acknowledgement for tracking."),
                List.of("बिहार सर्विसप्लस खोलें और जाति प्रमाण पत्र सेवा चुनें।", "नागरिक निर्देशिका और दस्तावेज़ों की मौजूदा सूची पढ़ें।", "आधिकारिक पोर्टल से आवेदन करें या RTPS काउंटर / CSC पर सहायता लें।", "आवेदन ट्रैक करने के लिए पावती सुरक्षित रखें।"), RTPS),
            service("income-certificate", "CERTIFICATES", "file", "Income certificate", "आय प्रमाण पत्र",
                "Use Bihar’s official RTPS portal to find the current application steps.", "आय प्रमाण पत्र के आवेदन के मौजूदा चरण बिहार के आधिकारिक RTPS पोर्टल पर देखें।",
                "Bihar ServicePlus lists income certificates at block, sub-division and district levels. Check the current service page for the applicable level and documents.", "बिहार सर्विसप्लस पर आय प्रमाण पत्र के लिए प्रखंड, अनुमंडल और जिला स्तर के विकल्प हैं। लागू स्तर और दस्तावेज़ों के लिए सेवा का मौजूदा पेज देखें।",
                List.of("Open Bihar ServicePlus and choose the income certificate service.", "Review the applicant manual and current document list.", "Submit through the official portal or get help at an RTPS counter / CSC.", "Keep the acknowledgement for tracking."),
                List.of("बिहार सर्विसप्लस खोलें और आय प्रमाण पत्र सेवा चुनें।", "नागरिक निर्देशिका और दस्तावेज़ों की मौजूदा सूची पढ़ें।", "आधिकारिक पोर्टल से आवेदन करें या RTPS काउंटर / CSC पर सहायता लें।", "आवेदन ट्रैक करने के लिए पावती सुरक्षित रखें।"), RTPS),
            service("character-certificate", "POLICE SERVICES", "shield", "Character certificate", "चरित्र प्रमाण पत्र",
                "Find the Bihar Police citizen-services page and official RTPS route.", "बिहार पुलिस नागरिक सेवा पेज पर आधिकारिक RTPS आवेदन मार्ग देखें।",
                "Bihar Police lists the character certificate as an RTPS service. Use the official application route and check its current instructions.", "बिहार पुलिस चरित्र प्रमाण पत्र को RTPS सेवा के रूप में सूचीबद्ध करती है। आधिकारिक आवेदन मार्ग खोलें और मौजूदा निर्देश देखें।",
                List.of("Open Bihar Police Citizen Services.", "Choose Character Certificate (RTPS).", "Review the latest instructions and required information.", "Use the official portal for your application."),
                List.of("बिहार पुलिस की नागरिक सेवाएँ खोलें।", "चरित्र प्रमाण पत्र (RTPS) चुनें।", "नवीनतम निर्देश और आवश्यक जानकारी पढ़ें।", "आवेदन के लिए आधिकारिक पोर्टल का उपयोग करें।"), "https://police.bihar.gov.in/services"),
            service("ration-card", "FOOD & PUBLIC DISTRIBUTION", "landmark", "Ration card", "राशन कार्ड",
                "Find the official Bihar service links for ration card applications and verification.", "राशन कार्ड आवेदन और सत्यापन के लिए बिहार की आधिकारिक सेवा लिंक देखें।",
                "Bihar ServicePlus lists ration card application and ration card details verification under Food & Consumer Protection services. Follow the linked official department flow.", "बिहार सर्विसप्लस पर खाद्य एवं उपभोक्ता संरक्षण विभाग के अंतर्गत राशन कार्ड आवेदन और विवरण सत्यापन की सेवाएँ सूचीबद्ध हैं। विभाग के आधिकारिक निर्देशों का पालन करें।",
                List.of("Open Bihar ServicePlus.", "Find Food & Consumer Protection Department services.", "Choose the relevant application or verification option.", "Check the official department page for current requirements."),
                List.of("बिहार सर्विसप्लस खोलें।", "खाद्य एवं उपभोक्ता संरक्षण विभाग की सेवाएँ खोजें।", "आवेदन या सत्यापन का सही विकल्प चुनें।", "मौजूदा शर्तों के लिए विभाग का आधिकारिक पेज देखें।"), RTPS),
            service("land-records", "LAND & REVENUE", "map", "Land records & mutation", "भूमि अभिलेख और दाखिल-खारिज",
                "Locate Bihar’s official land record, mutation and status services.", "बिहार की आधिकारिक भूमि अभिलेख, दाखिल-खारिज और स्थिति सेवाएँ खोजें।",
                "Bihar ServicePlus links to land services such as online Jamabandi, mutation and mutation status. Continue on the linked government service for current requirements.", "बिहार सर्विसप्लस पर ऑनलाइन जमाबंदी, दाखिल-खारिज और आवेदन स्थिति जैसी भूमि सेवाओं के लिंक हैं। मौजूदा शर्तों के लिए संबंधित सरकारी सेवा देखें।",
                List.of("Open Bihar ServicePlus and find Revenue and Land Reforms Department.", "Choose the land-record or mutation service you need.", "Check the current government instructions before submitting.", "Save your acknowledgement or reference number securely."),
                List.of("बिहार सर्विसप्लस खोलें और राजस्व एवं भूमि सुधार विभाग खोजें।", "ज़रूरत के अनुसार भूमि अभिलेख या दाखिल-खारिज सेवा चुनें।", "आवेदन से पहले सरकारी निर्देशों की मौजूदा जानकारी देखें।", "पावती या आवेदन संख्या सुरक्षित रखें।"), RTPS),
            service("aadhaar-services", "IDENTITY SERVICES", "id", "Aadhaar card services", "आधार कार्ड सेवाएँ",
                "Find official UIDAI help for Aadhaar enrolment, updates, downloads, and appointments.", "आधार नामांकन, अपडेट, डाउनलोड और अपॉइंटमेंट के लिए UIDAI की आधिकारिक जानकारी पाएँ।",
                "UIDAI provides official links for Aadhaar enrolment and updates. Some requests can be completed online when eligible; others require a visit to an Aadhaar enrolment or update centre. Check the current instructions and accepted documents with UIDAI.", "UIDAI आधार नामांकन और अपडेट के लिए आधिकारिक लिंक देता है। कुछ सेवाएँ पात्र होने पर ऑनलाइन की जा सकती हैं; अन्य के लिए आधार नामांकन या अपडेट केंद्र जाना पड़ सकता है। मौजूदा निर्देश और मान्य दस्तावेज़ UIDAI से जाँचें।",
                List.of("Choose enrolment, an update, download, or appointment on UIDAI’s official site.", "Check the current service instructions and accepted document list.", "Use UIDAI’s appointment or centre-locator option if an in-person visit is needed.", "Enter an Aadhaar number or OTP only on an official UIDAI page. Never share it in this guide."),
                List.of("UIDAI की आधिकारिक साइट पर नामांकन, अपडेट, डाउनलोड या अपॉइंटमेंट चुनें।", "सेवा के मौजूदा निर्देश और मान्य दस्तावेज़ों की सूची देखें।", "केंद्र जाना हो तो UIDAI का अपॉइंटमेंट या केंद्र खोजने का विकल्प इस्तेमाल करें।", "आधार नंबर या OTP केवल UIDAI की आधिकारिक साइट पर दर्ज करें। इस मार्गदर्शिका में साझा न करें।"), "https://uidai.gov.in/en/my-aadhaar")
        );

        for (ServiceInfo service : seed) {
            Long count = jdbc.queryForObject("SELECT COUNT(*) FROM service_guides WHERE slug = ?", Long.class, service.slug());
            if (count == null || count == 0) {
                jdbc.update("""
                    INSERT INTO service_guides
                    (slug, category, icon, title, hi, summary, summary_hi, detail, detail_hi, steps_text, steps_hi_text, target_url, source_checked)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """, service.slug(), service.category(), service.icon(), service.title(), service.hi(),
                    service.summary(), service.summaryHi(), service.detail(), service.detailHi(),
                    String.join("\n", service.steps()), String.join("\n", service.stepsHi()), service.url(),
                    Date.valueOf(SOURCE_CHECKED));
            }
        }
    }

    private static ServiceInfo service(String slug, String category, String icon, String title, String hi,
            String summary, String summaryHi, String detail, String detailHi,
            List<String> steps, List<String> stepsHi, String url) {
        return new ServiceInfo(slug, category, icon, title, hi, summary, summaryHi, detail, detailHi,
                steps, stepsHi, url, SOURCE_CHECKED.toString());
    }

    private static ServiceInfo mapRow(ResultSet rs, int rowNumber) throws SQLException {
        return new ServiceInfo(rs.getString("slug"), rs.getString("category"), rs.getString("icon"),
                rs.getString("title"), rs.getString("hi"), rs.getString("summary"), rs.getString("summary_hi"),
                rs.getString("detail"), rs.getString("detail_hi"), lines(rs.getString("steps_text")),
                lines(rs.getString("steps_hi_text")), rs.getString("target_url"),
                rs.getDate("source_checked").toLocalDate().toString());
    }

    private static List<String> lines(String text) { return text == null || text.isBlank() ? List.of() : text.lines().toList(); }
}
