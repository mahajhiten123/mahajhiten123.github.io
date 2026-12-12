export const me = {
  name: 'Hiten Mahajan',
  email: 'mahajan.hiten360@gmail.com',
  phone: '+919289125582',
  phoneShow: '+91 92891 25582',
  location: 'Gurugram, Haryana, India',
  // Set to a Formspree URL (https://formspree.io/f/xxxx) to send from the page; empty opens the visitor's email app.
  formEndpoint: '',
}

export const handles: { label: string; text: string; href: string; icon: 'mail' | 'phone' | 'linkedin' | 'github' | 'x' }[] = [
  { label: 'Email', text: me.email, href: `mailto:${me.email}`, icon: 'mail' },
  { label: 'Phone', text: me.phoneShow, href: `tel:${me.phone}`, icon: 'phone' },
  { label: 'LinkedIn', text: 'hitenm16', href: 'https://linkedin.com/in/hitenm16', icon: 'linkedin' },
  { label: 'GitHub', text: 'hiten016', href: 'https://github.com/hiten016', icon: 'github' },
  { label: 'X', text: 'hit50838', href: 'https://x.com/hit50838', icon: 'x' },
]

export const profiles = [
  { label: 'Codeforces', handle: 'naruto77', href: 'https://codeforces.com/profile/naruto77' },
  { label: 'LeetCode', handle: 'naruto021', href: 'https://leetcode.com/u/QeO27ZBJOD/' },
  { label: 'CodeChef', handle: 'naruto021', href: 'https://www.codechef.com/users/naruto021' },
  { label: 'Medium', handle: '@hiten016', href: 'https://medium.com/@hiten016' },
]

export const about = [
  'I am a Software Developer and Competitive Programmer (Pupil ranked on Codeforces). Previously I worked as a Research Intern at IIT Delhi and an undergraduate teaching assistant for CC223 course at LNMIIT. Participated in national level hackathons, with ranks in the Adobe India Hackathon (Top 5 %) and the Amazon ML Challenge (AIR-91).',
  'I write about ML concepts on Medium and solve maths puzzles on Matiks. Apart from ML, I also have hands-on experience with hardware layout design using Cadence Virtuoso and Vivado as part of my coursework.',
  'Looking forward to opportunities in MLE, Data Scientist and SDE roles.',
]

export type Project = { title: string; period: string; desc: string; tags: string[]; url: string }
export const projects: Project[] = [
  { title: 'Restaurant Management System', period: 'Apr – May 2026',
    desc: 'Built a Go-based backend supporting order processing and user authentication through REST APIs. Implemented Redis caching for frequently accessed menu and user data to reduce database load and improve response times. Used goroutines and channels for concurrent order processing.',
    tags: ['Go', 'REST APIs', 'Redis', 'Goroutines'],
    url: 'https://github.com/hiten016' /* TODO: exact repo URL */ },
  { title: 'RAG Decision System', period: 'May – June 2026',
    desc: 'Built a Retrieval-Augmented Generation system that identifies user intent and emotional context to generate responses using Qwen3-4B. Implemented hybrid retrieval with BM25 and E5-Large embeddings, followed by reranking, achieving 88.3% Recall@5. Evaluated response quality using RAGAS, achieving 0.84 faithfulness and 0.81 answer relevancy.',
    tags: ['Qwen3-4B', 'RAG', 'BM25', 'E5-Large', 'Reranking', 'RAGAS'],
    url: 'https://github.com/hiten016/Emotion-based-RAG' },
  { title: 'Smart Product Pricing – Amazon ML Challenge', period: 'Oct 2025',
    desc: 'Developed and benchmarked a RoBERTa-Large regression model against a multimodal approach integrating SigLIP image embeddings for product price prediction. Designed a 1024–128–1 regression head trained with MSE loss on log1p-transformed prices, achieving 42.5% SMAPE and AIR 91 among 70K participants.',
    tags: ['PyTorch', 'RoBERTa-Large', 'SigLIP', 'Multimodal Learning', 'Regression'],
    url: 'https://github.com/hiten016/MLChallenge2025' },
  { title: 'Semantic Webcrawler', period: 'June – July 2025',
    desc: 'Built a Reddit discussion analysis pipeline using PRAW for data collection and Sentence-BERT for semantic representation. Indexed embeddings with FAISS to enable efficient similarity search, retrieve related discussions and identify recurring themes across conversations.',
    tags: ['Python', 'PRAW', 'Sentence-BERT', 'FAISS', 'Semantic Search'],
    url: 'https://github.com/hiten016/Semantic-Webcrawler' },
]

export type Job = { when: string; place: string; title: string; org: string; points: string[] }
export const work: Job[] = [
  { when: 'Aug – Dec 2026', place: 'Gurugram, Haryana', title: 'Product Development Intern', org: 'Oorja On Move Infra Pvt. Ltd.',
    points: ['Developed customer-facing product journeys for solar installation, maintenance and cleaning services, structuring service discovery and booking workflows around customer requirements and operational processes.'] },
  { when: 'May – July 2026', place: 'Gurugram, Haryana', title: 'Summer Intern', org: 'Oorja On Move Infra Pvt. Ltd.',
    points: ['Built a PV System Tracking platform providing solar operators with real-time monitoring, performance reports, weather-based forecasting and automated anomaly alerts.',
      'Integrated an AI assistant to enable faster access to operational insights.'] },
  { when: 'Aug to Sept 2025', place: 'Amazon', title: 'Amazon ML Summer School', org: 'Selected among the top 3,000 participants nationwide',
    points: ['Advanced coursework in machine learning, deep learning, generative AI and recommendation systems.'] },
  { when: 'May to July 2025', place: 'New Delhi', title: 'Summer Research Intern', org: 'Indian Institute of Technology Delhi',
    points: ['Built Python pipelines for large-scale Reddit data collection and preprocessing for low-resource NLP research.',
      'Curated benchmark datasets for emotion classification, toxicity detection and hate-speech detection across low-resource languages.'] },
]
export const roles: Job[] = [
  { when: 'LNMIIT', place: 'Jaipur', title: 'Undergraduate Teaching Assistant', org: 'Introduction to AI/ML (CC223)', points: ['Conducted programming labs under Prof. Nishant Gupta.'] },
  { when: 'NSS LNMIIT', place: 'Jaipur', title: 'Teaching Volunteer', org: 'National Service Scheme', points: ['Taught basic mathematics to secondary school students in a nearby community.'] },
]

export const achievements: { when: string; text: string }[] = [
  { when: 'Oct 2025', text: 'Amazon ML Challenge 2025: AIR 91 among 70K participants.' },
  { when: '2025', text: 'Adobe India Hackathon 2025: top 5% among 95K teams.' },
  { when: '2025', text: 'Flipkart Grid Hackathon 2025: qualified for Round 2.' },
  { when: 'Aug 2025', text: 'Amazon ML Summer School 2025: selected among the top 3,000 participants nationwide.' },
  { when: 'Ongoing', text: 'Pupil on Codeforces and 1750 rated on LeetCode.' },
  { when: '2019', text: 'Qualified Pre-Regional Mathematics Olympiad (Pre-RMO).' },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['C++', 'Python', 'Go', 'SQL'] },
  { group: 'ML and statistics', items: ['NumPy', 'Pandas', 'Scikit-learn', 'Regression', 'XGBoost', 'Decision trees', 'A/B testing', 'Hypothesis testing'] },
  { group: 'Deep learning', items: ['PyTorch', 'Transformers', 'LLMs', 'Vision-language models', 'RAG'] },
  { group: 'Development', items: ['FastAPI', 'REST APIs', 'Redis', 'MongoDB', 'AWS', 'React.js'] },
  { group: 'Hardware', items: ['Cadence Virtuoso', 'Xilinx Vivado'] },
]

export const learning = [
  { title: 'CS224N Practice Notebooks', kind: 'Learning implementations', desc: 'Notebooks where I implement and practise ideas from Stanford’s CS224N (NLP with deep learning) as I learn them.', url: 'https://github.com/hiten016/CS224N-Practice-Notebooks' },
  { title: 'LLM Reading List', kind: 'Research paper implementations', desc: 'A reading list of LLM papers, with implementations of the papers I work through.', url: 'https://github.com/hiten016/LLM_Reading_List' },
]

export const posts = [
  { slug: 'rotary-position-embeddings', title: 'Rotary Position Embeddings (RoPE), explained by implementing them', date: 'Sept 10, 2026', readTime: 6,
    excerpt: 'Why RoPE replaced learned and sinusoidal position embeddings in modern LLMs like Gemma and Llama, and how to implement it in a dozen lines of PyTorch.',
    tags: ['transformers', 'rope', 'pytorch'], medium: 'https://medium.com/@hiten016' },
]
