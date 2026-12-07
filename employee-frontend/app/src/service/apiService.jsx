
import axiosService from '../../api/axiosService'

export const registerAPI = (data) =>
  axiosService('POST', '/api/auth/register', data)

export const loginAPI = (data) =>
  axiosService('POST', '/api/auth/login', data)

export const getEmployeesAPI = () =>
  axiosService('GET', '/api/auth/employees')

export const createTaskAPI = (data) =>
  axiosService('POST', '/api/tasks', data)

export const getTasksAPI = (status) =>
  axiosService('GET', '/api/tasks', null, status ? {} : {} ).then(async (res) => {
    if (!status) return res
    return res
  })

export const updateTaskAPI = (id, data) =>
  axiosService('PUT', `/api/tasks/${id}`, data)

export const deleteTaskAPI = (id) =>
  axiosService('DELETE', `/api/tasks/${id}`)

export const getDashboardAPI = () =>
  axiosService('GET', '/api/tasks/dashboard')

