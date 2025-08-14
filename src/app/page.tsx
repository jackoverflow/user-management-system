'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import toast, { Toaster } from 'react-hot-toast'
import { Edit, Trash2, Save, X, User, Calendar, Clock } from 'lucide-react'
import Swal from 'sweetalert2'

interface User {
  id: string
  firstname: string
  lastname: string
  dateOfBirth: string
  age: number
  createdAt: string
}

interface FormData {
  firstname: string
  lastname: string
  dateOfBirth: string
  age: string
}

export default function Home() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [fetchError, setFetchError] = useState('')
  const [fetchingUsers, setFetchingUsers] = useState(false)
  const [editingUser, setEditingUser] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<Partial<User>>({})

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormData>()

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setFetchingUsers(true)
      setFetchError('') // Clear any previous errors
      const response = await fetch('/api/users')
      const data = await response.json()
      
      // Check if the response is successful and data is an array
      if (response.ok && Array.isArray(data)) {
        setUsers(data)
      } else {
        // Handle error response
        const errorMessage = data.error || 'Unknown error'
        console.error('Error fetching users:', errorMessage)
        setFetchError(errorMessage)
        setUsers([]) // Set empty array to prevent map error
      }
    } catch (error) {
      console.error('Error fetching users:', error)
      setFetchError('Failed to connect to server')
      setUsers([]) // Set empty array to prevent map error
    } finally {
      setFetchingUsers(false)
    }
  }

  const onSubmit = async (data: FormData) => {
    setLoading(true)

    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        await Swal.fire({
          title: 'Created!',
          text: 'User has been created successfully.',
          icon: 'success',
          confirmButtonColor: '#10B981',
          timer: 2000,
          timerProgressBar: true
        })
        reset()
        fetchUsers() // Refresh the users list
      } else {
        const errorData = await response.json()
        await Swal.fire({
          title: 'Error!',
          text: `Failed to create user: ${errorData.error}`,
          icon: 'error',
          confirmButtonColor: '#EF4444'
        })
      }
    } catch (error) {
      await Swal.fire({
        title: 'Error!',
        text: 'An unexpected error occurred while creating the user.',
        icon: 'error',
        confirmButtonColor: '#EF4444'
      })
    } finally {
      setLoading(false)
    }
  }

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date()
    const birthDate = new Date(dateOfBirth)
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    
    return age
  }

  const handleEdit = (user: User) => {
    setEditingUser(user.id)
    setEditForm({
      firstname: user.firstname,
      lastname: user.lastname,
      dateOfBirth: user.dateOfBirth.split('T')[0], // Convert to YYYY-MM-DD format
      age: user.age
    })
  }

  const handleCancelEdit = () => {
    setEditingUser(null)
    setEditForm({})
  }

  const handleSaveEdit = async (userId: string) => {
    try {
      // Show loading state
      Swal.fire({
        title: 'Saving...',
        text: 'Please wait while we update the user.',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading()
        }
      })

      const response = await fetch(`/api/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editForm),
      })

      if (response.ok) {
        await Swal.fire({
          title: 'Updated!',
          text: 'User has been updated successfully.',
          icon: 'success',
          confirmButtonColor: '#10B981',
          timer: 2000,
          timerProgressBar: true
        })
        setEditingUser(null)
        setEditForm({})
        fetchUsers() // Refresh the list
      } else {
        const errorData = await response.json()
        await Swal.fire({
          title: 'Error!',
          text: `Failed to update user: ${errorData.error}`,
          icon: 'error',
          confirmButtonColor: '#EF4444'
        })
      }
    } catch (error) {
      await Swal.fire({
        title: 'Error!',
        text: 'An unexpected error occurred while updating the user.',
        icon: 'error',
        confirmButtonColor: '#EF4444'
      })
    }
  }

  const showMessage = (text: string, type: 'success' | 'error' = 'success') => {
    if (type === 'success') {
      toast.success(text, {
        duration: 3000,
        position: 'top-right',
        style: {
          background: '#10B981',
          color: '#fff',
        },
      })
    } else {
      toast.error(text, {
        duration: 4000,
        position: 'top-right',
        style: {
          background: '#EF4444',
          color: '#fff',
        },
      })
    }
  }

  const handleDelete = async (userId: string) => {
    // Find the user to get their name for the confirmation
    const user = users.find(u => u.id === userId)
    const userName = user ? `${user.firstname} ${user.lastname}` : 'this user'

    const result = await Swal.fire({
      title: 'Are you sure?',
      text: `You are about to delete ${userName}. This action cannot be undone!`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Yes, delete!',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
      customClass: {
        popup: 'rounded-lg',
        confirmButton: 'rounded-md',
        cancelButton: 'rounded-md'
      }
    })

    if (result.isConfirmed) {
      try {
        // Show loading state
        Swal.fire({
          title: 'Deleting...',
          text: 'Please wait while we delete the user.',
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading()
          }
        })

        const response = await fetch(`/api/users/${userId}`, {
          method: 'DELETE',
        })

        if (response.ok) {
          await Swal.fire({
            title: 'Deleted!',
            text: `${userName} has been deleted successfully.`,
            icon: 'success',
            confirmButtonColor: '#10B981',
            timer: 2000,
            timerProgressBar: true
          })
          fetchUsers() // Refresh the list
        } else {
          const errorData = await response.json()
          await Swal.fire({
            title: 'Error!',
            text: `Failed to delete user: ${errorData.error}`,
            icon: 'error',
            confirmButtonColor: '#EF4444'
          })
        }
      } catch (error) {
        await Swal.fire({
          title: 'Error!',
          text: 'An unexpected error occurred while deleting the user.',
          icon: 'error',
          confirmButtonColor: '#EF4444'
        })
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Toaster />
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
          User Management System
        </h1>

        {/* Form Section */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <User className="w-6 h-6 mr-2 text-blue-600" />
            Add New User
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  {...register('firstname', { required: 'First name is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter first name"
                />
                {errors.firstname && (
                  <p className="text-red-500 text-sm mt-1">{errors.firstname.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  {...register('lastname', { required: 'Last name is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter last name"
                />
                {errors.lastname && (
                  <p className="text-red-500 text-sm mt-1">{errors.lastname.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date of Birth
                </label>
                <input
                  type="date"
                  {...register('dateOfBirth', { 
                    required: 'Date of birth is required',
                    onChange: (e) => {
                      const age = calculateAge(e.target.value)
                      setValue('age', age.toString())
                    }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.dateOfBirth && (
                  <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Age
                </label>
                <input
                  type="number"
                  {...register('age', { 
                    required: 'Age is required',
                    min: { value: 0, message: 'Age must be positive' }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Age will be calculated automatically"
                  readOnly
                />
                {errors.age && (
                  <p className="text-red-500 text-sm mt-1">{errors.age.message}</p>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating...' : 'Create User'}
            </button>
          </form>
        </div>

        {/* Users List Section */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <User className="w-6 h-6 mr-2 text-blue-600" />
              Users List
            </h2>
            <div className="text-sm text-gray-500">
              {users.length} user{users.length !== 1 ? 's' : ''} found
            </div>
          </div>
          
          {fetchError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center justify-between">
              <div className="flex items-center">
                <strong>Error loading users:</strong> {fetchError}
              </div>
              <button 
                onClick={fetchUsers}
                className="ml-2 text-red-800 underline hover:no-underline font-medium"
              >
                Try again
              </button>
            </div>
          )}
          
          {fetchingUsers ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
              <p className="text-gray-500">Loading users...</p>
            </div>
          ) : users.length === 0 && !fetchError ? (
            <div className="text-center py-12">
              <User className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No users found</p>
              <p className="text-gray-400 text-sm">Add your first user using the form above</p>
            </div>
                      ) : (
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-full divide-y divide-gray-100">
                <thead className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4" />
                        <span>Name</span>
                      </div>
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>Date of Birth</span>
                      </div>
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4" />
                        <span>Age</span>
                      </div>
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>Created</span>
                      </div>
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {Array.isArray(users) && users
                    .filter(user => user && user.id && user.firstname && user.lastname) // Filter out invalid users
                    .map((user) => (
                      <tr key={user.id} className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 border-l-4 border-transparent hover:border-blue-500">
                        <td className="px-6 py-4 whitespace-nowrap">
                          {editingUser === user.id ? (
                            <div className="flex space-x-2">
                              <input
                                type="text"
                                value={editForm.firstname || ''}
                                onChange={(e) => setEditForm({...editForm, firstname: e.target.value})}
                                className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                                placeholder="First"
                              />
                              <input
                                type="text"
                                value={editForm.lastname || ''}
                                onChange={(e) => setEditForm({...editForm, lastname: e.target.value})}
                                className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                                placeholder="Last"
                              />
                            </div>
                          ) : (
                            <div className="text-sm font-medium text-gray-900">
                              {user.firstname} {user.lastname}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {editingUser === user.id ? (
                            <input
                              type="date"
                              value={editForm.dateOfBirth || ''}
                              onChange={(e) => {
                                const age = calculateAge(e.target.value)
                                setEditForm({
                                  ...editForm, 
                                  dateOfBirth: e.target.value,
                                  age: age
                                })
                              }}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                          ) : (
                            user.dateOfBirth ? new Date(user.dateOfBirth).toLocaleDateString() : 'N/A'
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {editingUser === user.id ? (
                            <input
                              type="number"
                              value={editForm.age || ''}
                              onChange={(e) => setEditForm({...editForm, age: parseInt(e.target.value) || 0})}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                              readOnly
                            />
                          ) : (
                            user.age || 'N/A'
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {editingUser === user.id ? (
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleSaveEdit(user.id)}
                                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
                              >
                                <Save className="w-3 h-3 mr-1" />
                                Save
                              </button>
                              <button
                                onClick={handleCancelEdit}
                                className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors duration-200"
                              >
                                <X className="w-3 h-3 mr-1" />
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleEdit(user)}
                                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                              >
                                <Edit className="w-3 h-3 mr-1" />
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(user.id)}
                                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
                              >
                                <Trash2 className="w-3 h-3 mr-1" />
                                Delete
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
