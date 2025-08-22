// Translation types
export type TranslationKey = 
  | 'welcome_to'
  | 'hare_krishna_blog'
  | 'hero_description'
  | 'start_reading'
  | 'featured_posts'
  | 'featured_articles'
  | 'featured_description'
  | 'articles'
  | 'readers'
  | 'rating'
  | 'growth'
  | 'loading_posts'
  | 'failed_to_load'
  | 'retry'
  | 'no_posts_available'
  | 'write_first_post'
  | 'read_more'
  | 'view_all_posts'
  | 'search_articles'
  | 'stay_updated'
  | 'newsletter_description'
  | 'enter_email'
  | 'subscribe'
  | 'no_spam'
  | 'ready_to_start'
  | 'journey_description'
  | 'browse_articles'
  | 'learn_more_about_us'
  | 'showing_content_in'
  | 'by'
  | 'home'
  | 'blog'
  | 'about'
  | 'contact'
  | 'all_posts'
  | 'add_blog'
  | 'select_language'
  | 'create_new_blog_post'
  | 'blog_title'
  | 'category'
  | 'author'
  | 'featured_image_url'
  | 'content'
  | 'publish_blog_post'
  | 'cancel'
  | 'publishing'
  | 'publishing_in'
  | 'create_posts_other_languages'
  | 'multi_language_support'
  | 'rich_text_editor_desc'
  | 'category_organization_desc'
  | 'back_to_blog'
  | 'share_thoughts'
  | 'english'
  | 'tamil'
  | 'telugu'
  | 'kannada'
  | 'hindi';

export type Language = 'english' | 'tamil' | 'telugu' | 'kannada' | 'hindi';

// Translation object
export const translations: Record<Language, Record<TranslationKey, string>> = {
  english: {
    welcome_to: "Welcome to",
    hare_krishna_blog: "Hare Krishna Blog",
    hero_description: "Discover insights, tutorials, and stories about web development, technology, and spiritual growth. Join our community of developers and spiritual seekers.",
    start_reading: "Start Reading",
    featured_posts: "Featured Posts",
    featured_articles: "Featured Articles",
    featured_description: "Dive into our most popular and recent posts covering web development, technology insights, and spiritual wisdom.",
    articles: "Articles",
    readers: "Readers",
    rating: "Rating",
    growth: "Growth",
    loading_posts: "Loading blog posts...",
    failed_to_load: "Failed to load blog posts",
    retry: "Retry",
    no_posts_available: "No blog posts available in",
    write_first_post: "Write the First Post",
    read_more: "Read More",
    view_all_posts: "View All Posts",
    search_articles: "Search articles...",
    stay_updated: "Stay Updated",
    newsletter_description: "Get the latest articles and insights delivered straight to your inbox.",
    enter_email: "Enter your email",
    subscribe: "Subscribe",
    no_spam: "No spam, unsubscribe at any time.",
    ready_to_start: "Ready to Start Your Journey?",
    journey_description: "Explore our comprehensive guides, tutorials, and insights to accelerate your development journey.",
    browse_articles: "Browse Articles",
    learn_more_about_us: "Learn More About Us",
    showing_content_in: "Showing content in:",
    by: "By",
    home: "Home",
    blog: "Blog",
    about: "About",
    contact: "Contact",
    all_posts: "All Posts",
    add_blog: "Add Blog",
    select_language: "Select Language",
    create_new_blog_post: "Create New Blog Post",
    blog_title: "Blog Title",
    category: "Category",
    author: "Author",
    featured_image_url: "Featured Image URL",
    content: "Content",
    publish_blog_post: "Publish Blog Post",
    cancel: "Cancel",
    publishing: "Publishing...",
    publishing_in: "Publishing in",
    create_posts_other_languages: "This blog post will be published in",
    multi_language_support: "Multi-language Support",
    rich_text_editor_desc: "Create beautiful blog posts with our advanced rich text editor supporting images, links, formatting, and more.",
    category_organization_desc: "Organize your posts with predefined categories like Ekadasi, How-to guides, and spiritual insights.",
    back_to_blog: "Back to Blog",
    share_thoughts: "Share your thoughts and insights with the community",
    english: "English",
    tamil: "Tamil",
    telugu: "Telugu",
    kannada: "Kannada",
    hindi: "Hindi"
  },
  tamil: {
    welcome_to: "வரவேற்கிறோம்",
    hare_krishna_blog: "ஹரே கிருஷ்ணா வலைப்பதிவு",
    hero_description: "வலை மேம்பாடு, தொழில்நுட்பம் மற்றும் ஆன்மிக வளர்ச்சி பற்றிய நுண்ணறிவுகள், வழிகாட்டுதல்கள் மற்றும் கதைகளைக் கண்டறியுங்கள். டெவலப்பர்கள் மற்றும் ஆன்மிக தேடுபவர்களின் எங்கள் சமூகத்தில் சேருங்கள்.",
    start_reading: "படிக்க ஆரம்பிக்கவும்",
    featured_posts: "சிறப்புக் கட்டுரைகள்",
    featured_articles: "சிறப்பு கட்டுரைகள்",
    featured_description: "வலை மேம்பாடு, தொழில்நுட்ப நுண்ணறிவுகள் மற்றும் ஆன்மிக ஞானத்தை உள்ளடக்கிய எங்கள் மிகவும் பிரபலமான மற்றும் சமீபத்திய இடுகைகளில் மூழ்குங்கள்.",
    articles: "கட்டுரைகள்",
    readers: "வாசகர்கள்",
    rating: "மதிப்பீடு",
    growth: "வளர்ச்சி",
    loading_posts: "வலைப்பதிவு இடுகைகள் ஏற்றப்படுகின்றன...",
    failed_to_load: "வலைப்பதிவு இடுகைகளை ஏற்ற முடியவில்லை",
    retry: "மீண்டும் முயற்சிக்கவும்",
    no_posts_available: "இல் வலைப்பதிவு இடுகைகள் எதுவும் இல்லை",
    write_first_post: "முதல் இடுகையை எழுதுங்கள்",
    read_more: "மேலும் படிக்கவும்",
    view_all_posts: "அனைத்து இடுகைகளையும் பார்க்கவும்",
    search_articles: "கட்டுரைகளைத் தேடுங்கள்...",
    stay_updated: "புதுப்பித்த நிலையில் இருங்கள்",
    newsletter_description: "சமீபத்திய கட்டுரைகள் மற்றும் நுண்ணறிவுகளை உங்கள் இன்பாக்ஸில் நேரடியாகப் பெறுங்கள்.",
    enter_email: "உங்கள் மின்னஞ்சலை உள்ளிடுங்கள்",
    subscribe: "குழுசேரு",
    no_spam: "ஸ்பேம் இல்லை, எந்த நேரத்திலும் குழுசேர்க்கையை ரத்து செய்யுங்கள்.",
    ready_to_start: "உங்கள் பயணத்தைத் தொடங்க தயாரா?",
    journey_description: "உங்கள் மேம்பாட்டு பயணத்தை விரைவுபடுத்த எங்கள் விரிவான வழிகாட்டிகள், வழிகாட்டுதல்கள் மற்றும் நுண்ணறிவுகளை ஆராயுங்கள்.",
    browse_articles: "கட்டுரைகளைப் பார்க்கவும்",
    learn_more_about_us: "எங்களைப் பற்றி மேலும் அறிக",
    showing_content_in: "உள்ளடக்கம் காட்டப்படுகிறது:",
    by: "மூலம்",
    home: "முகப்பு",
    blog: "வலைப்பதிவு",
    about: "பற்றி",
    contact: "தொடர்பு",
    all_posts: "அனைத்து இடுகைகள்",
    add_blog: "வலைப்பதிவு சேர்க்கவும்",
    select_language: "மொழியைத் தேர்ந்தெடுக்கவும்",
    create_new_blog_post: "புதிய வலைப்பதிவு இடுகையை உருவாக்கவும்",
    blog_title: "வலைப்பதிவு தலைப்பு",
    category: "வகை",
    author: "ஆசிரியர்",
    featured_image_url: "சிறப்பு படத்தின் URL",
    content: "உள்ளடக்கம்",
    publish_blog_post: "வலைப்பதிவு இடுகையை வெளியிடுங்கள்",
    cancel: "ரத்து செய்",
    publishing: "வெளியிடப்படுகிறது...",
    publishing_in: "வெளியிடப்படுகிறது",
    create_posts_other_languages: "இந்த வலைப்பதிவு இடுகை வெளியிடப்படும்",
    multi_language_support: "பல மொழி ஆதரவு",
    rich_text_editor_desc: "படங்கள், இணைப்புகள், வடிவமைப்பு மற்றும் பலவற்றை ஆதரிக்கும் எங்கள் மேம்பட்ட ரிச் டெக்ஸ்ட் எடிட்டருடன் அழகான வலைப்பதிவு இடுகைகளை உருவாக்கவும்.",
    category_organization_desc: "ஏகாதசி, எப்படி வழிகாட்டிகள் மற்றும் ஆன்மிக நுண்ணறிவுகள் போன்ற முன்னரே வரையறுக்கப்பட்ட வகைகளுடன் உங்கள் இடுகைகளை ஒழுங்கமைக்கவும்.",
    back_to_blog: "வலைப்பதிவுக்குத் திரும்பு",
    share_thoughts: "சமூகத்துடன் உங்கள் எண்ணங்களையும் நுண்ணறிவுகளையும் பகிர்ந்து கொள்ளுங்கள்",
    english: "ஆங்கிலம்",
    tamil: "தமிழ்",
    telugu: "தெலுங்கு",
    kannada: "கன்னடம்",
    hindi: "ஹிந்தி"
  },
  telugu: {
    welcome_to: "స్వాగతం",
    hare_krishna_blog: "హరే కృష్ణ బ్లాగ్",
    hero_description: "వెబ్ డెవలప్‌మెంట్, టెక్నాలజీ మరియు ఆధ్యాత్మిక వృద్ధి గురించి అంతర్దృష్టులు, ట్యుటోరియల్స్ మరియు కథలను కనుగొనండి. డెవలపర్లు మరియు ఆధ్యాత్మిక అన్వేషకుల మా కమ్యూనిటీలో చేరండి.",
    start_reading: "చదవడం ప్రారంభించండి",
    featured_posts: "ప్రత్యేక పోస్ట్‌లు",
    featured_articles: "ప్రత్యేక వ్యాసాలు",
    featured_description: "వెబ్ డెవలప్‌మెంట్, టెక్నాలజీ అంతర్దృష్టులు మరియు ఆధ్యాత్మిక జ్ఞానాన్ని కవర్ చేసే మా అత్యంత ప్రాచుర్యం మరియు ఇటీవలి పోస్ట్‌లలో మునిగిపోండి.",
    articles: "వ్యాసాలు",
    readers: "పాఠకులు",
    rating: "రేటింగ్",
    growth: "వృద్ధి",
    loading_posts: "బ్లాగ్ పోస్ట్‌లు లోడ్ అవుతున్నాయి...",
    failed_to_load: "బ్లాగ్ పోస్ట్‌లను లోడ్ చేయడంలో విఫలమైంది",
    retry: "మళ్లీ ప్రయత్నించండి",
    no_posts_available: "లో బ్లాగ్ పోస్ట్‌లు ఏవీ అందుబాటులో లేవు",
    write_first_post: "మొదటి పోస్ట్ రాయండి",
    read_more: "మరింత చదవండి",
    view_all_posts: "అన్ని పోస్ట్‌లను చూడండి",
    search_articles: "వ్యాసాలను వెతకండి...",
    stay_updated: "అప్‌డేట్‌గా ఉండండి",
    newsletter_description: "తాజా వ్యాసాలు మరియు అంతర్దృష్టులను మీ ఇన్‌బాక్స్‌కు నేరుగా పొందండి.",
    enter_email: "మీ ఇమెయిల్ ఎంటర్ చేయండి",
    subscribe: "సబ్‌స్క్రయిబ్ చేయండి",
    no_spam: "స్పామ్ లేదు, ఎప్పుడైనా అన్‌సబ్‌స్క్రయిబ్ చేయండి.",
    ready_to_start: "మీ ప్రయాణాన్ని ప్రారంభించడానికి సిద్ధంగా ఉన్నారా?",
    journey_description: "మీ డెవలప్‌మెంట్ ప్రయాణాన్ని వేగవంతం చేయడానికి మా సమగ్ర గైడ్‌లు, ట్యుటోరియల్స్ మరియు అంతర్దృష్టులను అన్వేషించండి.",
    browse_articles: "వ్యాసాలను బ్రౌజ్ చేయండి",
    learn_more_about_us: "మా గురించి మరింత తెలుసుకోండి",
    showing_content_in: "కంటెంట్ చూపబడుతోంది:",
    by: "ద్వారా",
    home: "హోమ్",
    blog: "బ్లాగ్",
    about: "గురించి",
    contact: "సంప్రదించండి",
    all_posts: "అన్ని పోస్ట్‌లు",
    add_blog: "బ్లాగ్ జోడించండి",
    select_language: "భాషను ఎంచుకోండి",
    create_new_blog_post: "కొత్త బ్లాగ్ పోస్ట్ సృష్టించండి",
    blog_title: "బ్లాగ్ టైటిల్",
    category: "వర్గం",
    author: "రచయిత",
    featured_image_url: "ఫీచర్డ్ ఇమేజ్ URL",
    content: "కంటెంట్",
    publish_blog_post: "బ్లాగ్ పోస్ట్‌ను ప్రచురించండి",
    cancel: "రద్దు చేయండి",
    publishing: "ప్రచురిస్తోంది...",
    publishing_in: "ప్రచురిస్తోంది",
    create_posts_other_languages: "ఈ బ్లాగ్ పోస్ట్ ప్రచురించబడుతుంది",
    multi_language_support: "బహుళ భాషా మద్దతు",
    rich_text_editor_desc: "చిత్రాలు, లింక్‌లు, ఫార్మాటింగ్ మరియు మరిన్నింటికి మద్దతు ఇచ్చే మా అధునాతన రిచ్ టెక్స్ట్ ఎడిటర్‌తో అందమైన బ్లాగ్ పోస్ట్‌లను సృష్టించండి.",
    category_organization_desc: "ఏకాదశి, హౌ-టు గైడ్‌లు మరియు ఆధ్యాత్మిక అంతర్దృష్టుల వంటి ముందుగా నిర్వచించిన వర్గాలతో మీ పోస్ట్‌లను నిర్వహించండి.",
    back_to_blog: "బ్లాగ్‌కు తిరిగి వెళ్లండి",
    share_thoughts: "కమ్యూనిటీతో మీ ఆలోచనలు మరియు అంతర్దృష్టులను పంచుకోండి",
    english: "ఆంగ్లం",
    tamil: "తమిళం",
    telugu: "తెలుగు",
    kannada: "కన్నడ",
    hindi: "హిందీ"
  },
  kannada: {
    welcome_to: "ಸ್ವಾಗತ",
    hare_krishna_blog: "ಹರೇ ಕೃಷ್ಣ ಬ್ಲಾಗ್",
    hero_description: "ವೆಬ್ ಡೆವಲಪ್‌ಮೆಂಟ್, ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಬೆಳವಣಿಗೆಯ ಬಗ್ಗೆ ಒಳನೋಟಗಳು, ಟ್ಯುಟೋರಿಯಲ್‌ಗಳು ಮತ್ತು ಕಥೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ. ಡೆವಲಪರ್‌ಗಳು ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಅನ್ವೇಷಕರ ನಮ್ಮ ಸಮುದಾಯದಲ್ಲಿ ಸೇರಿ.",
    start_reading: "ಓದಲು ಪ್ರಾರಂಭಿಸಿ",
    featured_posts: "ವಿಶೇಷ ಪೋಸ್ಟ್‌ಗಳು",
    featured_articles: "ವಿಶೇಷ ಲೇಖನಗಳು",
    featured_description: "ವೆಬ್ ಡೆವಲಪ್‌ಮೆಂಟ್, ತಂತ್ರಜ್ಞಾನ ಒಳನೋಟಗಳು ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಬುದ್ಧಿವಂತಿಕೆಯನ್ನು ಒಳಗೊಂಡಿರುವ ನಮ್ಮ ಅತ್ಯಂತ ಜನಪ್ರಿಯ ಮತ್ತು ಇತ್ತೀಚಿನ ಪೋಸ್ಟ್‌ಗಳಲ್ಲಿ ಮುಳುಗಿ.",
    articles: "ಲೇಖನಗಳು",
    readers: "ಓದುಗರು",
    rating: "ರೇಟಿಂಗ್",
    growth: "ಬೆಳವಣಿಗೆ",
    loading_posts: "ಬ್ಲಾಗ್ ಪೋಸ್ಟ್‌ಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...",
    failed_to_load: "ಬ್ಲಾಗ್ ಪೋಸ್ಟ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ವಿಫಲವಾಗಿದೆ",
    retry: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    no_posts_available: "ನಲ್ಲಿ ಯಾವುದೇ ಬ್ಲಾಗ್ ಪೋಸ್ಟ್‌ಗಳು ಲಭ್ಯವಿಲ್ಲ",
    write_first_post: "ಮೊದಲ ಪೋಸ್ಟ್ ಬರೆಯಿರಿ",
    read_more: "ಇನ್ನಷ್ಟು ಓದಿ",
    view_all_posts: "ಎಲ್ಲಾ ಪೋಸ್ಟ್‌ಗಳನ್ನು ನೋಡಿ",
    search_articles: "ಲೇಖನಗಳನ್ನು ಹುಡುಕಿ...",
    stay_updated: "ಅಪ್‌ಡೇಟ್‌ನಲ್ಲಿರಿ",
    newsletter_description: "ಇತ್ತೀಚಿನ ಲೇಖನಗಳು ಮತ್ತು ಒಳನೋಟಗಳನ್ನು ನಿಮ್ಮ ಇನ್‌ಬಾಕ್ಸ್‌ಗೆ ನೇರವಾಗಿ ಪಡೆಯಿರಿ.",
    enter_email: "ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ",
    subscribe: "ಚಂದಾದಾರರಾಗಿ",
    no_spam: "ಸ್ಪ್ಯಾಮ್ ಇಲ್ಲ, ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ಅನ್‌ಸಬ್‌ಸ್ಕ್ರೈಬ್ ಮಾಡಿ.",
    ready_to_start: "ನಿಮ್ಮ ಪ್ರಯಾಣವನ್ನು ಪ್ರಾರಂಭಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?",
    journey_description: "ನಿಮ್ಮ ಅಭಿವೃದ್ಧಿ ಪ್ರಯಾಣವನ್ನು ವೇಗಗೊಳಿಸಲು ನಮ್ಮ ಸಮಗ್ರ ಮಾರ್ಗದರ್ಶಿಗಳು, ಟ್ಯುಟೋರಿಯಲ್‌ಗಳು ಮತ್ತು ಒಳನೋಟಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",
    browse_articles: "ಲೇಖನಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ",
    learn_more_about_us: "ನಮ್ಮ ಬಗ್ಗೆ ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ",
    showing_content_in: "ವಿಷಯವನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ:",
    by: "ದ್ವಾರಾ",
    home: "ಮುಖ್ಯಪುಟ",
    blog: "ಬ್ಲಾಗ್",
    about: "ಬಗ್ಗೆ",
    contact: "ಸಂಪರ್ಕಿಸಿ",
    all_posts: "ಎಲ್ಲಾ ಪೋಸ್ಟ್‌ಗಳು",
    add_blog: "ಬ್ಲಾಗ್ ಸೇರಿಸಿ",
    select_language: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    create_new_blog_post: "ಹೊಸ ಬ್ಲಾಗ್ ಪೋಸ್ಟ್ ರಚಿಸಿ",
    blog_title: "ಬ್ಲಾಗ್ ಶೀರ್ಷಿಕೆ",
    category: "ವರ್ಗ",
    author: "ಲೇಖಕ",
    featured_image_url: "ವಿಶೇಷ ಚಿತ್ರ URL",
    content: "ವಿಷಯ",
    publish_blog_post: "ಬ್ಲಾಗ್ ಪೋಸ್ಟ್ ಪ್ರಕಟಿಸಿ",
    cancel: "ರದ್ದುಮಾಡಿ",
    publishing: "ಪ್ರಕಟಿಸಲಾಗುತ್ತಿದೆ...",
    publishing_in: "ಪ್ರಕಟಿಸಲಾಗುತ್ತಿದೆ",
    create_posts_other_languages: "ಈ ಬ್ಲಾಗ್ ಪೋಸ್ಟ್ ಪ್ರಕಟಿಸಲಾಗುವುದು",
    multi_language_support: "ಬಹು ಭಾಷಾ ಬೆಂಬಲ",
    rich_text_editor_desc: "ಚಿತ್ರಗಳು, ಲಿಂಕ್‌ಗಳು, ಫಾರ್ಮ್ಯಾಟಿಂಗ್ ಮತ್ತು ಇನ್ನಷ್ಟನ್ನು ಬೆಂಬಲಿಸುವ ನಮ್ಮ ಸುಧಾರಿತ ರಿಚ್ ಟೆಕ್ಸ್ಟ್ ಎಡಿಟರ್‌ನೊಂದಿಗೆ ಸುಂದರವಾದ ಬ್ಲಾಗ್ ಪೋಸ್ಟ್‌ಗಳನ್ನು ರಚಿಸಿ.",
    category_organization_desc: "ಏಕಾದಶಿ, ಹೇಗೆ ಮಾರ್ಗದರ್ಶಿಗಳು ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಒಳನೋಟಗಳಂತಹ ಪೂರ್ವನಿರ್ಧರಿತ ವರ್ಗಗಳೊಂದಿಗೆ ನಿಮ್ಮ ಪೋಸ್ಟ್‌ಗಳನ್ನು ಸಂಘಟಿಸಿ.",
    back_to_blog: "ಬ್ಲಾಗ್‌ಗೆ ಹಿಂತಿರುಗಿ",
    share_thoughts: "ಸಮುದಾಯದೊಂದಿಗೆ ನಿಮ್ಮ ಆಲೋಚನೆಗಳು ಮತ್ತು ಒಳನೋಟಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ",
    english: "ಇಂಗ್ಲಿಷ್",
    tamil: "ತಮಿಳು",
    telugu: "ತೆಲುಗು",
    kannada: "ಕನ್ನಡ",
    hindi: "ಹಿಂದಿ"
  },
  hindi: {
    welcome_to: "आपका स्वागत है",
    hare_krishna_blog: "हरे कृष्ण ब्लॉग",
    hero_description: "वेब डेवलपमेंट, तकनीक और आध्यात्मिक विकास के बारे में अंतर्दृष्टि, ट्यूटोरियल और कहानियों की खोज करें। डेवलपर्स और आध्यात्मिक खोजकर्ताओं के हमारे समुदाय में शामिल हों।",
    start_reading: "पढ़ना शुरू करें",
    featured_posts: "विशेष पोस्ट",
    featured_articles: "विशेष लेख",
    featured_description: "वेब डेवलपमेंट, तकनीकी अंतर्दृष्टि और आध्यात्मिक ज्ञान को कवर करने वाली हमारी सबसे लोकप्रिय और हाल की पोस्ट्स में गोता लगाएं।",
    articles: "लेख",
    readers: "पाठक",
    rating: "रेटिंग",
    growth: "वृद्धि",
    loading_posts: "ब्लॉग पोस्ट लोड हो रही हैं...",
    failed_to_load: "ब्लॉग पोस्ट लोड करने में विफल",
    retry: "पुन: प्रयास करें",
    no_posts_available: "में कोई ब्लॉग पोस्ट उपलब्ध नहीं",
    write_first_post: "पहली पोस्ट लिखें",
    read_more: "और पढ़ें",
    view_all_posts: "सभी पोस्ट देखें",
    search_articles: "लेख खोजें...",
    stay_updated: "अपडेटेड रहें",
    newsletter_description: "नवीनतम लेख और अंतर्दृष्टि सीधे अपने इनबॉक्स में प्राप्त करें।",
    enter_email: "अपना ईमेल दर्ज करें",
    subscribe: "सब्सक्राइब करें",
    no_spam: "कोई स्पैम नहीं, कभी भी अनसब्सक्राइब करें।",
    ready_to_start: "अपनी यात्रा शुरू करने के लिए तैयार हैं?",
    journey_description: "अपनी डेवलपमेंट यात्रा को तेज़ करने के लिए हमारे व्यापक गाइड, ट्यूटोरियल और अंतर्दृष्टि का अन्वेषण करें।",
    browse_articles: "लेख ब्राउज़ करें",
    learn_more_about_us: "हमारे बारे में और जानें",
    showing_content_in: "सामग्री दिखाई जा रही है:",
    by: "द्वारा",
    home: "होम",
    blog: "ब्लॉग",
    about: "बारे में",
    contact: "संपर्क",
    all_posts: "सभी पोस्ट",
    add_blog: "ब्लॉग जोड़ें",
    select_language: "भाषा चुनें",
    create_new_blog_post: "नया ब्लॉग पोस्ट बनाएं",
    blog_title: "ब्लॉग शीर्षक",
    category: "श्रेणी",
    author: "लेखक",
    featured_image_url: "फीचर्ड इमेज URL",
    content: "सामग्री",
    publish_blog_post: "ब्लॉग पोस्ट प्रकाशित करें",
    cancel: "रद्द करें",
    publishing: "प्रकाशित हो रहा है...",
    publishing_in: "प्रकाशित हो रहा है",
    create_posts_other_languages: "यह ब्लॉग पोस्ट प्रकाशित होगी",
    multi_language_support: "बहु-भाषा समर्थन",
    rich_text_editor_desc: "छवियों, लिंक, फॉर्मेटिंग और अधिक का समर्थन करने वाले हमारे उन्नत रिच टेक्स्ट एडिटर के साथ सुंदर ब्लॉग पोस्ट बनाएं।",
    category_organization_desc: "एकादशी, हाउ-टू गाइड और आध्यात्मिक अंतर्दृष्टि जैसी पूर्वनिर्धारित श्रेणियों के साथ अपनी पोस्ट्स को व्यवस्थित करें।",
    back_to_blog: "ब्लॉग पर वापस जाएं",
    share_thoughts: "समुदाय के साथ अपने विचार और अंतर्दृष्टि साझा करें",
    english: "अंग्रेजी",
    tamil: "तमिल",
    telugu: "तेलुगु",
    kannada: "कन्नड़",
    hindi: "हिंदी"
  }
};

// Translation hook
export function useTranslation() {
  return { translations };
}
