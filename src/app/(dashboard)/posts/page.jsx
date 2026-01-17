"use client";

import React, { useState } from "react";
import {
  Table,
  Button,
  Space,
  Typography,
  Tag,
  Image as AntdImage,
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";
import AddBlogDialog from "@/components/AddBlogDialog";
import Link from "next/link";

const { Title, Paragraph } = Typography;

// Mockup Data
const blogData = [
  {
    key: "1",
    id: 1,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=100&h=100",
    title: "Mastering React 19 State Management",
    description:
      "Explore the new 'use' hook and how it simplifies data fetching and state handling in modern React applications.",
    category: "Development",
    date: "2024-03-20",
  },
  {
    key: "2",
    id: 2,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=100&h=100",
    title: "Data Visualization Best Practices",
    description:
      "Learn how to turn complex datasets into beautiful, intuitive charts that tell a compelling story for stakeholders.",
    category: "Design",
    date: "2024-03-18",
  },
  {
    key: "3",
    id: 3,
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=100&h=100",
    title: "Next.js 16: What's New?",
    description:
      "A deep dive into the latest features of Next.js 16, including partial prerendering and improved build speeds.",
    category: "Tech",
    date: "2024-03-15",
  },
  {
    key: "4",
    id: 4,
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=100&h=100",
    title: "The Rise of Agentic AI",
    description:
      "How autonomous AI agents are changing the way developer tools work and increasing productivity across teams.",
    category: "A.I.",
    date: "2024-03-12",
  },
];

export default function PostsPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const columns = [
    {
      title: "Image",
      dataIndex: "image",
      key: "image",
      width: 120,
      render: (src) => (
        <AntdImage
          src={src}
          alt="Blog"
          width={60}
          height={60}
          className="rounded-lg object-cover border border-slate-200"
          fallback="https://via.placeholder.com/60"
        />
      ),
    },
    {
      title: "Blog Content",
      dataIndex: "title",
      key: "content",
      render: (_, record) => (
        <div className="max-w-md">
          <Typography.Text strong className="text-lg block mb-1">
            {record.title}
          </Typography.Text>
          <Paragraph
            ellipsis={{ rows: 2 }}
            className="text-muted-foreground text-sm m-0"
          >
            {record.description}
          </Paragraph>
          <div className="mt-2 flex gap-2">
            <Tag color="processing" className="m-0">
              {record.category}
            </Tag>
            <span className="text-xs text-slate-400 self-center">
              {record.date}
            </span>
          </div>
        </div>
      ),
    },
    {
      title: "Action",
      key: "action",
      width: 150,
      align: "right",
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<EditOutlined className="text-blue-500" />}
            onClick={() => console.log("Edit", record.id)}
            className="hover:bg-blue-50 transition-colors"
          >
            Edit
          </Button>
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={() => console.log("Delete", record.id)}
            className="hover:bg-red-50 transition-colors"
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="p-6 md:p-8 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <Title level={2} className="!m-0">
            Blog Posts
          </Title>
          <Paragraph className="text-muted-foreground m-0 mt-1">
            Manage your content and keep your readers updated.
          </Paragraph>
        </div>
        <Link href="/blog">
          <Button
            type="primary"
            size="large"
            icon={<PlusOutlined />}
            className="!bg-[#81E541] hover:!bg-[#5eca1c] border-none text-black !font-bold h-11 px-6 shadow-sm"
          >
            Add Blog
          </Button>
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm"
      >
        <Table
          columns={columns}
          dataSource={blogData}
          pagination={{ pageSize: 5 }}
          className="ant-table-custom"
          rowClassName="hover:bg-slate-50 transition-colors"
        />
      </motion.div>
      {/* 
      <AddBlogDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} /> */}
    </div>
  );
}
