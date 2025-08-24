import axios from "axios";

const apiClient = axios.create({
    baseURL : "/api/v1/extension"
});

export const getFixedExtensions = () => apiClient.get('/fixed');

export const getCustomExtensions = () => apiClient.get('');

export const toggleFixedExtension = (check, extensionName) =>
  apiClient.post('/fixed', { check, extensionName });

export const createExtension = (extensionName) =>
  apiClient.post('', { extensionName });

export const deleteExtension = (extensionId) =>
  apiClient.patch(`/${extensionId}/delete`);