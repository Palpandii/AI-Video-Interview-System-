import axios from 'axios';

const BASE_URL = '/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ── 1. AUTH ─────────────────────────────────────────
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login:    (data) => api.post('/auth/login', data),
  logout:   ()     => api.post('/auth/logout'),
};

// ── 2. USER ─────────────────────────────────────────
export const userAPI = {
  getProfile:     ()     => api.get('/users/me'),
  updateProfile:  (data) => api.put('/users/me', data),
  changePassword: (data) => api.put('/users/me/password', data),
  getStats:       ()     => api.get('/users/me/stats'),
};

// ── 3. INTERVIEW ────────────────────────────────────
export const interviewAPI = {
  start:    (data) => api.post('/interviews', data),
  getAll:   ()     => api.get('/interviews'),
  getById:  (id)   => api.get(`/interviews/${id}`),
  complete: (id)   => api.put(`/interviews/${id}/complete`),
  delete:   (id)   => api.delete(`/interviews/${id}`),
};

// ── 4. QUESTION ─────────────────────────────────────
export const questionAPI = {
  getAll:        ()                    => api.get('/questions'),
  getByCategory: (cat)                 => api.get(`/questions/category/${cat}`),
  getRandom:     (category, limit = 5) => api.get(`/questions/random?category=${category}&limit=${limit}`),
  search:        (keyword)             => api.get(`/questions/search?keyword=${keyword}`),
  add:           (data)                => api.post('/questions', data),
  deactivate:    (id)                  => api.delete(`/questions/${id}`),
};

// ── 5. ANSWER ───────────────────────────────────────
export const answerAPI = {
  submit:         (data)         => api.post('/answers', data),
  getByInterview: (interviewId)  => api.get(`/answers/interview/${interviewId}`),
  getById:        (id)           => api.get(`/answers/${id}`),
};

// ── 6. AI ANALYSIS ──────────────────────────────────
export const aiAPI = {
  analyze:           (data)              => api.post('/ai/analyze', data),
  generateQuestions: (jobRole, category) => api.post('/ai/generate-questions', { jobRole, category }),
  getAnalysis:       (answerId)          => api.get(`/ai/analysis/${answerId}`),
};

// ── 7. REPORT ───────────────────────────────────────
export const reportAPI = {
  getByInterview: (interviewId) => api.get(`/reports/interview/${interviewId}`),
  generate:       (interviewId) => api.post(`/reports/generate/${interviewId}`),
  getMy:          ()             => api.get('/reports/my'),
};

// ── 8. FEEDBACK ─────────────────────────────────────
export const feedbackAPI = {
  submit:         (data) => api.post('/feedback', data),
  getMy:          ()     => api.get('/feedback/my'),
  getByInterview: (id)   => api.get(`/feedback/interview/${id}`),
};

// ── 9. VIDEO ────────────────────────────────────────
export const videoAPI = {
  upload: (answerId, file) => {
    const form = new FormData();
    form.append('file', file, 'answer.webm');
    return api.post(`/videos/upload/${answerId}`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getByAnswer: (answerId) => api.get(`/videos/answer/${answerId}`),
  streamUrl:   (answerId) =>
    `${BASE_URL}/videos/stream/${answerId}?token=${localStorage.getItem('token')}`,
};

// ── 10. ADMIN ───────────────────────────────────────
export const adminAPI = {
  getAllUsers:     ()   => api.get('/admin/users'),
  deactivateUser: (id) => api.put(`/admin/users/${id}/deactivate`),
  getStats:       ()   => api.get('/admin/stats'),
};

export default api;