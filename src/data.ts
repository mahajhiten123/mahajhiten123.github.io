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
  { label: 'LeetCode', handle: 'QeO27ZBJOD', href: 'https://leetcode.com/u/QeO27ZBJOD/' },
  { label: 'CodeChef', handle: 'naruto021', href: 'https://www.codechef.com/users/naruto021' },
  { label: 'Medium', handle: '@hiten016', href: 'https://medium.com/@hiten016' },
]

export const about = [
  'Final year BTech student in Electronics and Communication Engineering at LNMIIT. I am a competitive programmer and also interested in Vision Language Models and Applied ML roles. Previously I have worked as a Research Intern at IIT Delhi and an undergraduate teaching assistant at LNMIIT, and I have been active in hackathons, with ranks in the Adobe India Hackathon and the Amazon ML Challenge. Pupil on Codeforces and 1750 rated on LeetCode.',
  'I generally write about ML concepts on Medium and solve maths puzzles on Matiks. Apart from ML, I also have hands-on experience with hardware layout design using Cadence Virtuoso and Vivado as part of my coursework.',
  'Looking forward to opportunities in MLE, Applied Scientist and SDE roles, and to connecting with enthusiastic people to discuss interesting problems in applied ML.',
]

export const teams = ['Search', 'Ranking', 'Recommendation', 'Post-training']

export type Project = { title: string; period: string; desc: string; tags: string[]; url: string }
export const projects: Project[] = [
  { title: 'Restaurant Management System', period: 'Apr to May 2026',
    desc: 'A backend in Go supporting order processing and user authentication through REST APIs. Redis caches frequently accessed menu and user data, improving response times and reducing database load. Concurrent order processing with goroutines and channels handles multiple user requests at once.',
    tags: ['Go', 'REST', 'Redis', 'Goroutines'],
    url: 'https://github.com/hiten016' /* TODO: exact repo URL */ },
  { title: 'PaliGemma from scratch', period: 'Aug to Sept 2026',
    desc: 'Google’s PaliGemma vision-language model implemented in PyTorch: a SigLIP vision encoder and Gemma decoder with RoPE, grouped-query attention, RMSNorm, KV-cache, causal self-attention and autoregressive decoding. Supports image captioning and visual question answering.',
    tags: ['PyTorch', 'SigLIP', 'Gemma', 'VLM'],
    url: 'https://github.com/hiten016' /* TODO: exact repo URL */ },
  { title: 'RAG decision system', period: 'May to June 2026',
    desc: 'Adaptive RAG system that detects user intent and emotional state and produces context-aware answers with Qwen3-4B. Hybrid retrieval (BM25, E5-Large, reranking) reaches 88.3% Recall@5; RAGAS faithfulness 0.84 and answer relevancy 0.81.',
    tags: ['RAG', 'BM25', 'Reranking', 'Qwen3-4B', 'RAGAS'],
    url: 'https://github.com/hiten016/Emotion-based-RAG' },
  { title: 'Smart product pricing, Amazon ML Challenge', period: 'Oct 2025',
    desc: 'A RoBERTa-Large regressor benchmarked against a multimodal fusion model with SigLIP image embeddings. A 1024-128-1 regression head on log1p prices reached 42.5% SMAPE and AIR 91 among 70K participants.',
    tags: ['RoBERTa', 'SigLIP', 'Regression'],
    url: 'https://github.com/hiten016/MLChallenge2025' },
  { title: 'Semantic webcrawler', period: 'June to July 2025',
    desc: 'Reddit discussion analysis pipeline: PRAW crawling, Sentence-BERT embeddings and a FAISS index for similarity search, surfacing related discussions and recurring themes.',
    tags: ['PRAW', 'Sentence-BERT', 'FAISS'],
    url: 'https://github.com/hiten016/Semantic-Webcrawler' },
]

export type Job = { when: string; place: string; title: string; org: string; points: string[] }
export const work: Job[] = [
  { when: 'May 2026 to present', place: 'Gurugram, Haryana', title: 'Product Intern and Summer Intern', org: 'Oorja On Move Infra Pvt. Ltd.',
    points: ['Product Intern: developed customer-facing product journeys for solar installation, maintenance and cleaning services, structuring service discovery and booking flows around customer needs and operational workflows.',
      'Summer Intern: built a PV System Tracking platform giving solar operators real-time monitoring, reports, weather-based forecasting and automated anomaly alerts, and integrated an AI assistant for faster access to operational insights.'] },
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
  { group: 'Languages', items: ['C++', 'Python', 'Go', 'SQL', 'Verilog'] },
  { group: 'ML and statistics', items: ['Scikit-learn', 'Regression', 'XGBoost', 'Decision trees', 'A/B testing', 'Hypothesis testing'] },
  { group: 'Deep learning', items: ['PyTorch', 'Transformers', 'LLMs', 'Vision-language models', 'RAG'] },
  { group: 'Backend', items: ['Go', 'FastAPI', 'REST APIs', 'Redis', 'MongoDB', 'AWS', 'React.js'] },
  { group: 'Hardware', items: ['Cadence Virtuoso', 'Xilinx Vivado', 'Verilog HDL'] },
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
