// components/EditModal.tsx
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { toast } from "sonner";

interface Article {
  id: number;
  title: string;
  author: string;
  publishedDate: string;
  views: number;
  likes: number;
  comments: number;
}

interface EditModalProps {
  isEditOpen: boolean;
  setIsEditOpen: (open: boolean) => void;
  editData: Article | null;
  setEditData: (data: Article | null) => void;
  setArticles: React.Dispatch<React.SetStateAction<Article[]>>;
}

const EditModal = ({
  isEditOpen,
  setIsEditOpen,
  editData,
  setEditData,
  setArticles,
}: EditModalProps) => {
  const handleEditSave = () => {
    if (!editData) return;

    setArticles((prev) =>
      prev.map((a) => (a.id === editData.id ? editData : a))
    );
    toast.success(`Article "${editData.title}" updated successfully!`);
    setIsEditOpen(false);
  };

  return (
    <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Article</DialogTitle>
        </DialogHeader>
        {editData && (
          <div className="space-y-4">
            <div>
              <Label>Title</Label>
              <Input
                value={editData.title}
                onChange={(e) =>
                  setEditData({ ...editData, title: e.target.value })
                }
              />
            </div>
            <div>
              <Label>Author</Label>
              <Input
                value={editData.author}
                onChange={(e) =>
                  setEditData({ ...editData, author: e.target.value })
                }
              />
            </div>
            <div>
              <Label>Published Date</Label>
              <Input
                type="date"
                value={editData.publishedDate}
                onChange={(e) =>
                  setEditData({ ...editData, publishedDate: e.target.value })
                }
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label>Views</Label>
                <Input
                  type="number"
                  value={editData.views}
                  onChange={(e) =>
                    setEditData({ ...editData, views: +e.target.value })
                  }
                />
              </div>
              <div>
                <Label>Likes</Label>
                <Input
                  type="number"
                  value={editData.likes}
                  onChange={(e) =>
                    setEditData({ ...editData, likes: +e.target.value })
                  }
                />
              </div>
              <div>
                <Label>Comments</Label>
                <Input
                  type="number"
                  value={editData.comments}
                  onChange={(e) =>
                    setEditData({ ...editData, comments: +e.target.value })
                  }
                />
              </div>
            </div>
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsEditOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleEditSave}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditModal;
