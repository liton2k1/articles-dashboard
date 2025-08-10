export type Role = "admin" | "editor";

export type ArticleStatus = "Published" | "Draft";

export interface Article {
    id: string;
    title: string;
    author: string;
    publishedAt: string;
    views: number;
    likes: number;
    comments: number;
    content: string;
    status: ArticleStatus;
    history?: { date: string; views: number }[];
}
