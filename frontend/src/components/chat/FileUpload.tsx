import { Paperclip } from "lucide-react";

function FileUpload() {
  return (
    <button className="file-upload-btn">
      <Paperclip size={22} />
    </button>
  );
}

export default FileUpload;