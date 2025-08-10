"use client";

import { useState, useMemo } from "react";
import { Edit } from "lucide-react";
import { Input } from "../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Button } from "../../components/ui/button";
import EditModal from "../../components/EditModal/EditModal";

interface Article {
  id: number;
  title: string;
  author: string;
  publishedDate: string;
  views: number;
  likes: number;
  comments: number;
}

const mockArticles: Article[] = [
  {
    id: 1,
    title: "React Hooks in Depth",
    author: "Jane Doe",
    publishedDate: "2025-07-10",
    views: 500,
    likes: 120,
    comments: 15,
  },
  {
    id: 2,
    title: "TypeScript Basics",
    author: "John Smith",
    publishedDate: "2025-08-01",
    views: 320,
    likes: 95,
    comments: 8,
  },
  {
    id: 3,
    title: "Advanced CSS Tricks",
    author: "Jane Doe",
    publishedDate: "2025-06-15",
    views: 210,
    likes: 75,
    comments: 5,
  },
  {
    id: 4,
    title: "State Management with Redux",
    author: "Alice Johnson",
    publishedDate: "2025-07-22",
    views: 420,
    likes: 100,
    comments: 12,
  },
  {
    id: 5,
    title: "Building Accessible Apps",
    author: "Bob Lee",
    publishedDate: "2025-05-30",
    views: 380,
    likes: 110,
    comments: 9,
  },
];

const authors = Array.from(new Set(mockArticles.map((a) => a.author)));
const PAGE_SIZE = 5;

const sortOptions = [
  { value: "views", label: "Views" },
  { value: "likes", label: "Likes" },
  { value: "comments", label: "Comments" },
];

export default function Articles() {
  const [searchTerm, setSearchTerm] = useState("");
  const [authorFilter, setAuthorFilter] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortField, setSortField] = useState<"views" | "likes" | "comments">(
    "views"
  );
  const [currentPage, setCurrentPage] = useState(1);

  const [articles, setArticles] = useState(mockArticles);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editData, setEditData] = useState<Article | null>(null);

  const filteredArticles = useMemo(() => {
    let filtered = [...articles];

    if (authorFilter)
      filtered = filtered.filter((a) => a.author === authorFilter);
    if (dateFrom)
      filtered = filtered.filter((a) => a.publishedDate >= dateFrom);
    if (dateTo) filtered = filtered.filter((a) => a.publishedDate <= dateTo);
    if (searchTerm.trim()) {
      filtered = filtered.filter((a) =>
        a.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    filtered.sort((a, b) => b[sortField] - a[sortField]);

    return filtered;
  }, [articles, authorFilter, dateFrom, dateTo, searchTerm, sortField]);

  const totalPages = Math.ceil(filteredArticles.length / PAGE_SIZE);
  const paginatedArticles = filteredArticles.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const onPageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) setCurrentPage(newPage);
  };

  const onEdit = (article: Article) => {
    setEditData(article);
    setIsEditOpen(true);
  };

  return (
    <div className="bg-white p-5 rounded-md border border-gray-300 max-w-7xl mx-auto">
      {/* Filters */}
      <div className="flex flex-col md:flex-row md:flex-wrap gap-4 mb-6 items-stretch md:items-center min-w-0">
        <div className="w-full md:w-auto min-w-0">
          <Input
            placeholder="Search by title"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full"
          />
        </div>

        <div className="w-full md:w-auto min-w-0">
          <Select
            value={authorFilter || "all"}
            onValueChange={(value) => {
              setAuthorFilter(value === "all" ? "" : value);
              setCurrentPage(1);
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="All Authors" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">All Authors</SelectItem>
                {authors.map((author) => (
                  <SelectItem key={author} value={author}>
                    {author}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="w-full md:w-auto min-w-0">
          <Input
            type="date"
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="From Date"
            className="w-full"
          />
        </div>

        <div className="w-full md:w-auto min-w-0">
          <Input
            type="date"
            value={dateTo}
            onChange={(e) => {
              setDateTo(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="To Date"
            className="w-full"
          />
        </div>

        <div className="w-full md:w-auto min-w-0">
          <Select
            value={sortField}
            onValueChange={(value) => {
              setSortField(value as "views" | "likes" | "comments");
              setCurrentPage(1);
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {sortOptions.map(({ value, label }) => (
                  <SelectItem key={value} value={value}>
                    Sort by {label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table container */}
      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse border border-gray-300 rounded min-w-[600px]">
          <thead>
            <tr className="bg-gray-50">
              <th className="border border-gray-300 p-3 text-left">Title</th>
              <th className="border border-gray-300 p-3 text-left">Author</th>
              <th className="border border-gray-300 p-3 text-left">
                Published Date
              </th>
              <th className="border border-gray-300 p-3 text-left">Views</th>
              <th className="border border-gray-300 p-3 text-left">Likes</th>
              <th className="border border-gray-300 p-3 text-left">Comments</th>
              <th className="border border-gray-300 p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedArticles.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center p-6">
                  No articles found.
                </td>
              </tr>
            ) : (
              paginatedArticles.map((article) => (
                <tr key={article.id}>
                  <td className="border border-gray-300 p-3">
                    {article.title}
                  </td>
                  <td className="border border-gray-300 p-3">
                    {article.author}
                  </td>
                  <td className="border border-gray-300 p-3">
                    {new Date(article.publishedDate).toLocaleDateString()}
                  </td>
                  <td className="border border-gray-300 p-3">
                    {article.views}
                  </td>
                  <td className="border border-gray-300 p-3">
                    {article.likes}
                  </td>
                  <td className="border border-gray-300 p-3">
                    {article.comments}
                  </td>
                  <td className="border border-gray-300 p-3 text-center">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => onEdit(article)}
                      aria-label={`Edit ${article.title}`}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-6 flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-3">
        <div className="flex gap-3">
          <Button
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            variant="outline"
          >
            Previous
          </Button>
          <Button
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            variant="outline"
          >
            Next
          </Button>
        </div>
        <span className="text-sm text-gray-600">
          Page {currentPage} of {totalPages}
        </span>
      </div>

      {/* Edit Modal */}
      <EditModal
        isEditOpen={isEditOpen}
        setIsEditOpen={setIsEditOpen}
        editData={editData}
        setEditData={setEditData}
        setArticles={setArticles}
      />
    </div>
  );
}
