import api from './axios'

export const getPlayers = (params) => api.get('/players', { params })
export const getPlayerById = (id) => api.get(`/players/${id}`)
export const getPlayerByPublicToken = (token) => api.get(`/players/view/${token}`)
export const createPlayer = (data) => api.post('/players', data)
export const updatePlayer = (id, data) => api.put(`/players/${id}`, data)
