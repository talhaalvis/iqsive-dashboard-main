"use client"

import React, { useEffect, useState } from "react"
import { Table, Button, Space, Typography, Avatar, Tag, Modal, message } from "antd"
import { UserAddOutlined, DeleteOutlined, ExclamationCircleOutlined } from "@ant-design/icons"
import { motion } from "framer-motion"
import axios from "axios"

const { Title, Paragraph } = Typography
const { confirm } = Modal


const userData = [
  {
    key: "1",
    id: 1,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Zain",
    name: "Zain Nafees",
    email: "zain@iqsive.com",
    role: "Author",
    joinedDate: "2024-01-10",
  },
  {
    key: "2",
    id: 2,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    name: "Sarah Johnson",
    email: "sarah@iqsive.com",
    role: "Author",
    joinedDate: "2024-02-15",
  },
  {
    key: "3",
    id: 3,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike",
    name: "Michael Chen",
    email: "michael@iqsive.com",
    role: "Author",
    joinedDate: "2024-03-01",
  },
  {
    key: "4",
    id: 4,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
    name: "Emma Wilson",
    email: "emma@iqsive.com",
    role: "Author",
    joinedDate: "2024-03-12",
  },
]

export default function UsersPage() {
  const [users, setUsers] = useState([]) // State for API data
  const [loading, setLoading] = useState(true)
  const fetchUsers = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem("token") // Token uthayen
      
      const response = await axios.get("http://127.0.0.1:5000/api/auth/admins", {
        headers: {
          "x-auth-token": token // Backend check karega ke ye superadmin hai ya nahi
        }
      })
      
      // Backend se milne wala data state mein save karein
      setUsers(response.data)
    } catch (error) {
      console.error("Error fetching users:", error)
      message.error("Failed to load users list")
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    fetchUsers()
  }, [])
  // --- DELETE USER LOGIC ---
  const handleDelete = async (userId) => {
    try {
      const token = localStorage.getItem("token")
      await axios.delete(`http://127.0.0.1:5000/api/auth/admin/${userId}`, {
        headers: { "x-auth-token": token }
      })
      message.success("User deleted successfully")
      fetchUsers() // List refresh karein
    } catch (error) {
      message.error("Delete failed")
    }
  }
  // const showDeleteConfirm = (username) => {
  //   confirm({
  //     title: 'Are you sure you want to delete this user?',
  //     icon: <ExclamationCircleOutlined className="text-red-500" />,
  //     content: `This action will permanently remove ${username} from the system.`,
  //     okText: 'Yes, Delete',
  //     okType: 'danger',
  //     cancelText: 'No',
  //     onOk() {
  //       console.log('Deleted user:', username);
  //     },
  //     onCancel() {
  //       console.log('Cancel deletion');
  //     },
  //   });
  // };
  const showDeleteConfirm = (record) => {
    confirm({
      title: 'Are you sure?',
      content: `This will permanently remove ${record.firstName} ${record.lastName}.`,
      okText: 'Yes, Delete',
      okType: 'danger',
      onOk() {
        handleDelete(record._id) // Record ki actual MongoDB ID
      },
    })
  }

  // const columns = [
  //   {
  //     title: "User",
  //     dataIndex: "name",
  //     key: "user",
  //     render: (_, record) => (
  //       <Space size="middle">
  //         <Avatar 
  //           src={record.avatar} 
  //           size={45} 
  //           className="border-2 border-[#81E541]/20 shadow-sm"
  //         />
  //         <div>
  //           <Typography.Text strong className="block">{record.name}</Typography.Text>
  //           <Typography.Text type="secondary" className="text-xs">ID: #{record.id}</Typography.Text>
  //         </div>
  //       </Space>
  //     ),
  //   },
  //   {
  //     title: "Email",
  //     dataIndex: "email",
  //     key: "email",
  //     render: (email) => <span className="text-slate-600">{email}</span>,
  //   },
  //   {
  //     title: "Role",
  //     dataIndex: "role",
  //     key: "role",
  //     render: (role) => (
  //       <Tag color={role === 'Admin' ? 'gold' : 'blue'}>
  //         {role.toUpperCase()}
  //       </Tag>
  //     ),
  //   },
  //   {
  //     title: "Joined At",
  //     dataIndex: "joinedDate",
  //     key: "joinedDate",
  //     className: "text-slate-400 text-xs",
  //   },
  //   {
  //     title: "Action",
  //     key: "action",
  //     width: 100,
  //     align: 'right',
  //     render: (_, record) => (
  //       <Button 
  //         type="text" 
  //         danger 
  //         icon={<DeleteOutlined />}
  //         onClick={() => showDeleteConfirm(record.name)}
  //         className="hover:bg-red-50 transition-colors"
  //       >
  //         Delete
  //       </Button>
  //     ),
  //   },
  // ]
  const columns = [
    {
      title: "User",
      key: "user",
      render: (_, record) => (
        <Space size="middle">
          <Avatar 
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${record?.firstName}`} 
            size={45} 
          />
          <div>
            <Typography.Text strong className="block">{record.firstName} {record?.lastName}</Typography.Text>
            <Typography.Text type="secondary" className="text-xs">ID: #{record?._id?.slice(-5)}</Typography.Text>
          </div>
        </Space>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Status", // Approval status dikhana zaroori hai
      key: "status",
      render: (_, record) => (
        <Tag color={record.isApproved ? 'green' : 'volcano'}>
          {record.isApproved ? 'APPROVED' : 'PENDING'}
        </Tag>
      ),
    },
    // ... baaki columns ...
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Button 
          type="text" 
          danger 
          icon={<DeleteOutlined />}
          onClick={() => showDeleteConfirm(record)}
        >
          Delete
        </Button>
      ),
    },
  ]

  return (
    <div className="p-6 md:p-8 space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <Title level={2} className="!m-0">Authors & Users</Title>
          <Paragraph className="text-muted-foreground m-0 mt-1">
            Manage permissions and monitor user activity across the platform.
          </Paragraph>
        </div>
        <Button 
          type="primary" 
          size="large" 
          icon={<UserAddOutlined />}
          className="!bg-[#81E541] hover:!bg-[#5eca1c] border-none text-black !font-bold h-11 px-6 shadow-sm"
          onClick={() => console.log('Add User')}
        >
          Add User
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm"
      >
        {/* <Table 
          columns={columns} 
          dataSource={userData} 
          pagination={{ pageSize: 5 }}
          rowClassName="hover:bg-slate-50 transition-colors"
        /> */}
        <Table 
        loading={loading} // Loading spinner dikhayen
        columns={columns} 
        dataSource={users} 
        rowKey="_id" // MongoDB ID ko key banayen
        pagination={{ pageSize: 8 }}
         rowClassName="hover:bg-slate-50 transition-colors"
      />
      </motion.div>
    </div>
  )
}
