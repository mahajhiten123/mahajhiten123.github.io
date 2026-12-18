import type { BadgeSpec } from './sprites'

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

export const roleLine = 'SDE · Data Science · ML Engineer'

export const splashes = [
  'Pupil on Codeforces, 1332!', '1,169 problems mined!', 'Powered by Go and Redis!', '182-day streak!',
  'Believe it!', 'Set sail for MLE!', 'AIR 91 in Amazon ML Challenge!', 'Open to SDE and MLE roles!',
]

export const about = [
  'Final year BTech student in Electronics and Communication Engineering at LNMIIT. I am a competitive programmer and also interested in Vision Language Models and Applied ML roles. Previously I have worked as a Research Intern at IIT Delhi and an undergraduate teaching assistant at LNMIIT, and I have been active in hackathons, with ranks in the Adobe India Hackathon and the Amazon ML Challenge. Pupil (1332) on Codeforces and 1750 rated on LeetCode.',
  'I generally write about ML concepts on Medium and solve maths puzzles on Matiks. Apart from ML, I also have hands-on experience with hardware layout design using Cadence Virtuoso and Vivado as part of my coursework.',
  'Looking forward to opportunities in SDE, Data Science, MLE and Applied Scientist roles, and to connecting with enthusiastic people to discuss interesting problems in applied ML.',
]

/* ------------------------------ LeetCode (from your Rewind 2026 card) ------------------------------ */
export const leetcode = {
  display: 'naruto021',
  url: 'https://leetcode.com/u/QeO27ZBJOD/',
  accepted: 1169,
  submissions: 2051,
  easy: 237, medium: 578, hard: 165,
  streak: 182, dcc: 305, contestRank: '50,062', solutions: 10, upvotes: 0, lang: 'C++',
}

// Art is redrawn from scratch; names are descriptive (LeetCode does not print them on the Rewind card). Rename freely.
export const badges: BadgeSpec[] = [
  { id: 'shield', name: 'Shield badge', note: 'Special badge on the profile', main: '#3ddc84', ring: '#9be8c0', label: '', shield: true },
  { id: 'd365', name: '365 Days', note: 'Annual streak badge', main: '#ffd23f', ring: '#c9a45a', label: '365', sub: 'DAYS' },
  { id: 'y2026', name: '2026', note: 'Annual 2026 badge', main: '#ff9f2e', ring: '#d9a520', label: '2026' },
  { id: 'd200', name: '200 Days', note: 'Annual streak badge', main: '#b57bff', ring: '#aeb3c8', label: '200', sub: 'DAYS' },
  { id: 'd100', name: '100 Days', note: 'Annual streak badge', main: '#3b82f6', ring: '#aeb3c8', label: '100', sub: 'DAYS' },
  { id: 'd50', name: '50 Days', note: 'Annual streak badge', main: '#5fd13a', ring: '#aeb3c8', label: '50', sub: 'DAYS' },
  { id: 'oct', name: 'October', note: 'Daily Challenge monthly badge', main: '#9b7bff', ring: '#7d5ce0', label: '10', sub: 'OCT' },
  { id: 'sep', name: 'September', note: 'Daily Challenge monthly badge', main: '#9b7bff', ring: '#7d5ce0', label: '9', sub: 'SEP' },
  { id: 'aug', name: 'August', note: 'Daily Challenge monthly badge', main: '#ff6f91', ring: '#d6456b', label: '8', sub: 'AUG' },
  { id: 'jul', name: 'July', note: 'Daily Challenge monthly badge', main: '#ff8f85', ring: '#e0675e', label: '7', sub: 'JUL' },
  { id: 'jun', name: 'June', note: 'Daily Challenge monthly badge', main: '#ffa45c', ring: '#e07a2c', label: '6', sub: 'JUN' },
  { id: 'jan', name: 'January', note: 'Daily Challenge monthly badge', main: '#4aa8ff', ring: '#2f7fd1', label: '1', sub: 'JAN' },
]

/* Codeforces rank -> shinobi rank, for fun. Floor ratings follow Codeforces' own colour bands. */
export const cfLadder: { rank: string; from: number; shinobi: string }[] = [
  { rank: 'newbie', from: 0, shinobi: 'Academy student' },
  { rank: 'pupil', from: 1200, shinobi: 'Genin' },
  { rank: 'specialist', from: 1400, shinobi: 'Chunin' },
  { rank: 'expert', from: 1600, shinobi: 'Jonin' },
  { rank: 'candidate master', from: 1900, shinobi: 'Elite Jonin' },
  { rank: 'master', from: 2100, shinobi: 'Sannin' },
  { rank: 'international master', from: 2300, shinobi: 'Kage candidate' },
  { rank: 'grandmaster', from: 2400, shinobi: 'Hokage' },
]
export const cfHandle = 'naruto77'
// Shown until live Codeforces data loads (or if the API is unreachable).
export const cfFallback = { rating: 1332, rank: 'pupil' }

/* ------------------------------ Projects ------------------------------ */
export type Kind = 'backend' | 'ml' | 'nlp'
export type Project = {
  title: string; period: string; desc: string; tags: string[]; url: string; kind: Kind[]
  highlights: string[]; blog?: string; deepDive?: string
}
export const projects: Project[] = [
  { title: 'Restaurant Management System', period: 'Apr to May 2026', kind: ['backend'],
    desc: 'A backend in Go supporting order processing and user authentication through REST APIs. Redis caches frequently accessed menu and user data, improving response times and reducing database load. Concurrent order processing with goroutines and channels handles multiple user requests at once.',
    tags: ['Go', 'REST', 'Redis', 'Goroutines'], highlights: ['Redis cache', 'Goroutines + channels', 'Auth'],
    deepDive: '/backend',
    url: 'https://github.com/hiten016' /* TODO: exact repo URL */ },
  { title: 'Concurrent File Downloader', period: 'July 2026', kind: ['backend'],
    desc: 'A command-line file downloader in Go that speeds up downloads by splitting a file into 4 MB chunks and fetching them concurrently with HTTP Range requests. A dynamic pool of worker goroutines downloads the chunks, a mutex keeps file writes thread-safe, failed chunks are retried, and a live progress bar reports the download with total time at the end.',
    tags: ['Go', 'Goroutines', 'HTTP Range', 'Mutex', 'CLI'], highlights: ['4 MB chunks', 'Worker pool', 'Retries + progress bar'],
    url: 'https://github.com/hiten016/Concurrent-file-downloader-in-Go' },
  { title: 'PaliGemma from scratch', period: 'Aug to Sept 2026', kind: ['ml'],
    desc: 'Google’s PaliGemma vision-language model implemented in PyTorch: a SigLIP vision encoder and Gemma decoder with RoPE, grouped-query attention, RMSNorm, KV-cache, causal self-attention and autoregressive decoding. Supports image captioning and visual question answering.',
    tags: ['PyTorch', 'SigLIP', 'Gemma', 'VLM'], highlights: ['RoPE', 'GQA', 'KV-cache'],
    blog: 'rotary-position-embeddings',
    url: 'https://github.com/hiten016' /* TODO: exact repo URL */ },
  { title: 'RAG decision system', period: 'May to June 2026', kind: ['ml', 'nlp'],
    desc: 'Adaptive RAG system that detects user intent and emotional state and produces context-aware answers with Qwen3-4B. Hybrid retrieval (BM25, E5-Large, reranking) reaches 88.3% Recall@5; RAGAS faithfulness 0.84 and answer relevancy 0.81.',
    tags: ['RAG', 'BM25', 'Reranking', 'Qwen3-4B', 'RAGAS'], highlights: ['88.3% Recall@5', '0.84 faithfulness'],
    url: 'https://github.com/hiten016/Emotion-based-RAG' },
  { title: 'Smart product pricing, Amazon ML Challenge', period: 'Oct 2025', kind: ['ml'],
    desc: 'A RoBERTa-Large regressor benchmarked against a multimodal fusion model with SigLIP image embeddings. A 1024-128-1 regression head on log1p prices reached 42.5% SMAPE and AIR 91 among 70K participants.',
    tags: ['RoBERTa', 'SigLIP', 'Regression'], highlights: ['AIR 91 of 70K', '42.5% SMAPE'], blog: 'smart-product-pricing',
    url: 'https://github.com/hiten016/MLChallenge2025' },
  { title: 'Semantic webcrawler', period: 'June to July 2025', kind: ['nlp'],
    desc: 'Reddit discussion analysis pipeline: PRAW crawling, Sentence-BERT embeddings and a FAISS index for similarity search, surfacing related discussions and recurring themes.',
    tags: ['PRAW', 'Sentence-BERT', 'FAISS'], highlights: ['FAISS similarity search'],
    url: 'https://github.com/hiten016/Semantic-Webcrawler' },
]

/* ------------------------------ Experience ------------------------------ */
export type Job = { when: string; place: string; title: string; org: string; points: string[]; logo?: string }
export const work: Job[] = [
  { when: 'May to July 2025', place: 'New Delhi', title: 'Summer Research Intern', org: 'Indian Institute of Technology Delhi', logo: 'iitd',
    points: ['Built Python pipelines for large-scale Reddit data collection and preprocessing for low-resource NLP research.',
      'Curated benchmark datasets for emotion classification, toxicity detection and hate-speech detection across low-resource languages.'] },
  { when: 'Aug to Sept 2025', place: 'Amazon', title: 'Amazon ML Summer School', org: 'Selected among the top 3,000 participants nationwide', logo: 'amazon',
    points: ['Advanced coursework in machine learning, deep learning, generative AI and recommendation systems.'] },
]
export const roles: Job[] = [
  { when: 'LNMIIT', place: 'Jaipur', title: 'Undergraduate Teaching Assistant', org: 'Introduction to AI/ML (CC223)', logo: 'lnmiit', points: ['Conducted programming labs under Prof. Nishant Gupta.'] },
  { when: 'NSS LNMIIT', place: 'Jaipur', title: 'Teaching Volunteer', org: 'National Service Scheme', logo: 'nss', points: ['Taught basic mathematics to secondary school students in a nearby community.'] },
]

export const achievements: { when: string; title: string; text: string; sprite: 'trophy' | 'diamond' | 'emerald' | 'xp' | 'book'; logo?: string }[] = [
  { when: 'Oct 2025', title: 'Amazon ML Challenge 2025', text: 'AIR 91 among 70K participants.', sprite: 'diamond', logo: 'amazon' },
  { when: '2025', title: 'Adobe India Hackathon 2025', text: 'Top 5% among 95K teams.', sprite: 'trophy', logo: 'adobe' },
  { when: '2025', title: 'Flipkart Grid Hackathon 2025', text: 'Qualified for Round 2.', sprite: 'emerald', logo: 'flipkart' },
  { when: 'Aug 2025', title: 'Amazon ML Summer School 2025', text: 'Selected among the top 3,000 participants nationwide.', sprite: 'book', logo: 'amazon' },
  { when: 'Ongoing', title: 'Competitive programming', text: 'Pupil (1332) on Codeforces and 1750 rated on LeetCode.', sprite: 'xp' },
  { when: '2019', title: 'Pre-RMO', text: 'Qualified Pre-Regional Mathematics Olympiad.', sprite: 'xp' },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['C++', 'Python', 'Go', 'SQL', 'Verilog'] },
  { group: 'Backend', items: ['Go', 'FastAPI', 'REST APIs', 'Redis', 'MongoDB', 'AWS', 'React.js'] },
  { group: 'ML and statistics', items: ['Scikit-learn', 'Regression', 'XGBoost', 'Decision trees', 'A/B testing', 'Hypothesis testing'] },
  { group: 'Deep learning', items: ['PyTorch', 'Transformers', 'LLMs', 'Vision-language models', 'RAG'] },
  { group: 'Hardware', items: ['Cadence Virtuoso', 'Xilinx Vivado', 'Verilog HDL'] },
]

export const learning = [
  { title: 'CS224N Practice Notebooks', kind: 'Learning implementations', desc: 'Notebooks where I implement and practise ideas from Stanford’s CS224N (NLP with deep learning) as I learn them.', url: 'https://github.com/hiten016/CS224N-Practice-Notebooks' },
  { title: 'LLM Reading List', kind: 'Research paper implementations', desc: 'A reading list of LLM papers, with implementations of the papers I work through.', url: 'https://github.com/hiten016/LLM_Reading_List' },
]

/* ------------------------------ Backend ------------------------------ */
export const backendDecisions = [
  { icon: 'torch', title: 'Concurrent orders', body: 'Each incoming order is handed to goroutines over channels, so many users can place orders at the same time without blocking each other.' },
  { icon: 'diamond', title: 'Redis in front of the database', body: 'Frequently read data, such as the menu and user records, is served from Redis. Responses get faster and the database sees fewer reads.' },
  { icon: 'book', title: 'REST and authentication', body: 'Order processing and user authentication are exposed through REST APIs, so any client can sign in and place orders the same way.' },
  { icon: 'emerald', title: 'Chunked parallel downloads', body: 'The file is cut into 4 MB chunks fetched with HTTP Range requests by a pool of worker goroutines, so large downloads use the available bandwidth instead of a single stream.' },
  { icon: 'book', title: 'Safe writes and retries', body: 'A mutex keeps writes to the output file thread-safe, failed chunks are retried, and a live progress bar with total time shows how the download is going.' },
] as const

export const backendToolbox: { group: string; items: string[] }[] = [
  { group: 'Services', items: ['Go', 'FastAPI', 'REST APIs', 'Goroutines', 'HTTP Range requests'] },
  { group: 'Data', items: ['Redis', 'MongoDB', 'SQL'] },
  { group: 'Cloud and client', items: ['AWS', 'React.js'] },
]

/* ------------------------------ Writing: blog posts and interview experiences ------------------------------ */
export type Post = {
  slug: string; kind: 'blog' | 'interview'; title: string; excerpt: string; tags: string[]
  date?: string; readTime?: number; medium?: string
  company?: string; logo?: string; type?: 'Interview' | 'Hackathon'; role?: string
  draft?: boolean; outline?: string[]
}
const outline = ['How I got the call', 'The rounds', 'Questions I was asked', 'What I would do differently', 'Resources that helped']
export const posts: Post[] = [
  { slug: 'rotary-position-embeddings', kind: 'blog', title: 'Rotary Position Embeddings (RoPE), explained by implementing them', date: 'Sept 10, 2026', readTime: 6,
    excerpt: 'Why RoPE replaced learned and sinusoidal position embeddings in modern LLMs like Gemma and Llama, and how to implement it in a dozen lines of PyTorch.',
    tags: ['transformers', 'rope', 'pytorch'], medium: 'https://medium.com/@hiten016' },
  { slug: 'smart-product-pricing', kind: 'blog', title: 'Smart Product Pricing: predicting prices from text and images', date: 'Dec 18, 2026', readTime: 4,
    excerpt: 'How I approached the Amazon ML Challenge 2025 pricing problem: a RoBERTa-Large text regressor, a SigLIP image fusion variant, log1p targets and SMAPE.', tags: ['regression', 'roberta', 'siglip', 'amazon ml challenge'] },
  { slug: 'ibm-research', kind: 'interview', title: 'IBM Research interview experience', company: 'IBM Research', logo: 'ibm', type: 'Interview',
    excerpt: 'How the process went, what I was asked and how I prepared.', tags: ['research', 'interview'], draft: true, outline },
  { slug: 'amazon-applied-science', kind: 'interview', title: 'Amazon Applied Science Intern interview experience', company: 'Amazon', logo: 'amazon', type: 'Interview', role: 'Applied Science Intern',
    excerpt: 'Rounds, ML questions and how the Amazon ML Challenge and Summer School fed into it.', tags: ['applied science', 'interview'], draft: true, outline },
  { slug: 'adobe-round-2', kind: 'interview', title: 'Adobe India Hackathon, Round 2 experience', company: 'Adobe', logo: 'adobe', type: 'Hackathon',
    excerpt: 'What Round 2 looked like for a top 5% finish among 95K teams.', tags: ['hackathon', 'round 2'], draft: true, outline: ['How I got to Round 2', 'The problem', 'How we built it', 'What I would do differently', 'Resources that helped'] },
  { slug: 'flipkart-grid', kind: 'interview', title: 'Flipkart Grid experience', company: 'Flipkart', logo: 'flipkart', type: 'Hackathon',
    excerpt: 'From the first round to qualifying for Round 2 of Flipkart Grid 2025.', tags: ['hackathon', 'grid'], draft: true, outline: ['How I got to Round 2', 'The problem', 'How we built it', 'What I would do differently', 'Resources that helped'] },
]

/* ------------------------------ Concepts: CC223 Introduction to AI/ML ------------------------------ */
export type Res = { label: string; url: string }
export type Concept = { id: string; title: string; intuition: string; eq: string; watch: string; resources: Res[] }
const sk = (p: string, label: string): Res => ({ label, url: `https://scikit-learn.org/stable/modules/${p}.html` })
const mlu = (p: string, label: string): Res => ({ label, url: `https://mlu-explain.github.io/${p}/` })
export const concepts: Concept[] = [
  { id: 'generalise', title: 'Train, validate, test', intuition: 'Judge a model on data it never trained on, or you are only measuring memory.',
    eq: 'test error ≈ bias² + variance + noise', watch: 'Tuning hyperparameters on the test set leaks it. Use a validation split or cross-validation.',
    resources: [mlu('train-test-validation', 'Train, test and validation sets'), mlu('bias-variance', 'Bias and variance'), sk('cross_validation', 'scikit-learn: cross-validation')] },
  { id: 'linreg', title: 'Linear regression', intuition: 'Fit the line that makes the squared errors as small as possible.',
    eq: 'ŵ = (XᵀX)⁻¹ Xᵀ y', watch: 'Features on very different scales slow gradient descent and make weights hard to compare.',
    resources: [mlu('linear-regression', 'MLU-Explain: linear regression'), sk('linear_model', 'scikit-learn: linear models'), { label: 'Stanford CS229 notes', url: 'https://cs229.stanford.edu/' }] },
  { id: 'gd', title: 'Gradient descent', intuition: 'Walk downhill: step opposite the gradient, a little at a time.',
    eq: 'w ← w − η ∇L(w)', watch: 'A learning rate that is too big overshoots and diverges. Try it in the training dummy below.',
    resources: [{ label: 'CS231n: optimization', url: 'https://cs231n.github.io/optimization-1/' }, { label: 'Dive into Deep Learning: gradient descent', url: 'https://d2l.ai/chapter_optimization/gd.html' }] },
  { id: 'logreg', title: 'Logistic regression and metrics', intuition: 'Squash a linear score into a probability, then pick a threshold.',
    eq: 'p = σ(wᵀx),  σ(z) = 1 / (1 + e⁻ᶻ)', watch: 'Accuracy lies on imbalanced classes. Look at precision, recall and ROC-AUC.',
    resources: [mlu('logistic-regression', 'MLU-Explain: logistic regression'), mlu('precision-recall', 'Precision and recall'), mlu('roc-auc', 'ROC and AUC')] },
  { id: 'reg', title: 'Regularisation', intuition: 'Charge the model for large weights so it stops chasing noise.',
    eq: 'L(w) + λ‖w‖²  (ridge)   or   L(w) + λ‖w‖₁  (lasso)', watch: 'Scale features before regularising, or the penalty hits them unevenly.',
    resources: [sk('linear_model', 'scikit-learn: ridge and lasso'), { label: 'Mathematics for Machine Learning', url: 'https://mml-book.github.io/' }] },
  { id: 'knn', title: 'k-nearest neighbours', intuition: 'Classify a point by voting among the k closest training points.',
    eq: 'd(x, x′) = ‖x − x′‖₂', watch: 'In high dimensions every point is far from every other (the curse of dimensionality).',
    resources: [sk('neighbors', 'scikit-learn: nearest neighbours')] },
  { id: 'trees', title: 'Decision trees and ensembles', intuition: 'Ask a sequence of yes/no questions. Average many noisy trees to get a steady one.',
    eq: 'Gini = 1 − Σ pₖ²', watch: 'A deep tree memorises the training set. Limit depth, or use a random forest.',
    resources: [mlu('decision-tree', 'MLU-Explain: decision trees'), mlu('random-forest', 'MLU-Explain: random forest'), sk('ensemble', 'scikit-learn: ensembles')] },
  { id: 'svm', title: 'Support vector machines', intuition: 'Find the boundary with the widest margin between classes.',
    eq: 'min ½‖w‖²  s.t.  yᵢ(wᵀxᵢ + b) ≥ 1', watch: 'Kernels let a linear boundary bend, but C and γ need tuning.',
    resources: [sk('svm', 'scikit-learn: SVMs'), { label: 'Stanford CS229 notes', url: 'https://cs229.stanford.edu/' }] },
  { id: 'nb', title: 'Naive Bayes', intuition: 'Multiply the evidence from each feature as if features were independent.',
    eq: 'P(y | x) ∝ P(y) ∏ P(xᵢ | y)', watch: 'The independence assumption is wrong but often good enough, especially for text.',
    resources: [sk('naive_bayes', 'scikit-learn: naive Bayes')] },
  { id: 'kmeans', title: 'k-means clustering', intuition: 'Assign points to the nearest centre, move the centres, repeat.',
    eq: 'min Σᵢ ‖xᵢ − μ_c(i)‖²', watch: 'Results depend on the starting centres and on k. Run it several times.',
    resources: [{ label: 'Visualizing k-means', url: 'https://www.naftaliharris.com/blog/visualizing-k-means-clustering/' }, sk('clustering', 'scikit-learn: clustering')] },
  { id: 'pca', title: 'Principal component analysis', intuition: 'Rotate the data so the first axes carry the most variance, then keep a few.',
    eq: 'maximise Var(wᵀx)  s.t.  ‖w‖ = 1', watch: 'Centre (and usually scale) the data first. PCA only finds linear structure.',
    resources: [{ label: 'Explained Visually: PCA', url: 'https://setosa.io/ev/principal-component-analysis/' }, sk('decomposition', 'scikit-learn: decomposition')] },
  { id: 'nn', title: 'Neural networks and backprop', intuition: 'Stack simple units, then use the chain rule to push the error back through them.',
    eq: '∂L/∂w = ∂L/∂a · ∂a/∂z · ∂z/∂w', watch: 'Check gradients numerically when you write backprop by hand.',
    resources: [{ label: '3Blue1Brown: neural networks', url: 'https://www.3blue1brown.com/topics/neural-networks' }, { label: 'Karpathy: building micrograd', url: 'https://www.youtube.com/watch?v=VMj-3S1tku0' }, mlu('neural-networks', 'MLU-Explain: neural networks')] },
]
export const courseShelf: Res[] = [
  { label: 'Stanford CS229: machine learning', url: 'https://cs229.stanford.edu/' },
  { label: 'Andrew Ng: Machine Learning Specialization', url: 'https://www.coursera.org/specializations/machine-learning-introduction' },
  { label: 'Mathematics for Machine Learning (free book)', url: 'https://mml-book.github.io/' },
  { label: 'Deep Learning by Goodfellow, Bengio and Courville (free book)', url: 'https://www.deeplearningbook.org/' },
  { label: 'StatQuest (YouTube)', url: 'https://www.youtube.com/@statquest' },
  { label: 'scikit-learn user guide', url: 'https://scikit-learn.org/stable/user_guide.html' },
]
