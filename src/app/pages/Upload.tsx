import { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Upload as UploadIcon, FileText, FileSpreadsheet, Image as ImageIcon, X, CheckCircle, Brain } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { toast } from 'sonner';

type FileType = {
  id: string;
  file: File;
  preview?: string;
  uploading: boolean;
  progress: number;
  analyzed: boolean;
};

export function Upload() {
  const [files, setFiles] = useState<FileType[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const navigate = useNavigate();

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    processFiles(droppedFiles);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      processFiles(selectedFiles);
    }
  };

  const processFiles = (newFiles: File[]) => {
    const fileObjects: FileType[] = newFiles.map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
      uploading: false,
      progress: 0,
      analyzed: false,
    }));

    setFiles((prev) => [...prev, ...fileObjects]);
    toast.success(`${newFiles.length} file(s) added`);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const analyzeDocuments = async () => {
    if (files.length === 0) {
      toast.error('Please add files first');
      return;
    }

    // Simulate upload and analysis
    for (let i = 0; i < files.length; i++) {
      const fileId = files[i].id;
      setFiles((prev) =>
        prev.map((f) => (f.id === fileId ? { ...f, uploading: true } : f))
      );

      // Simulate progress
      for (let progress = 0; progress <= 100; progress += 20) {
        await new Promise((resolve) => setTimeout(resolve, 200));
        setFiles((prev) =>
          prev.map((f) => (f.id === fileId ? { ...f, progress } : f))
        );
      }

      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileId ? { ...f, uploading: false, analyzed: true } : f
        )
      );
    }

    toast.success('Documents analyzed successfully!');
    setTimeout(() => {
      navigate('/dashboard');
    }, 1000);
  };

  const getFileIcon = (type: string) => {
    if (type.includes('pdf')) return <FileText className="w-8 h-8 text-red-500" />;
    if (type.includes('sheet') || type.includes('excel'))
      return <FileSpreadsheet className="w-8 h-8 text-green-500" />;
    if (type.startsWith('image/'))
      return <ImageIcon className="w-8 h-8 text-blue-500" />;
    return <FileText className="w-8 h-8 text-slate-500" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <header className="border-b bg-white/50 dark:bg-slate-900/50 backdrop-blur-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Doc Intelligence
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/documents">
              <Button variant="ghost">All Documents</Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="outline">Dashboard</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Upload Your Documents
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Drag and drop your files or click to browse
            </p>
          </div>

          {/* Upload Area */}
          <Card className="border-2 border-dashed mb-8">
            <CardContent
              className={`p-12 text-center transition-colors ${isDragging
                  ? 'bg-blue-50 dark:bg-blue-950/20 border-blue-400'
                  : 'bg-white/50 dark:bg-slate-800/50'
                }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-6">
                <UploadIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Drop your files here
              </h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6">
                Supports PDF, Excel, JPG, PNG
              </p>
              <input
                type="file"
                id="fileInput"
                multiple
                accept=".pdf,.xlsx,.xls,.jpg,.jpeg,.png"
                onChange={handleFileInput}
                className="hidden"
              />
              <Button
                onClick={() => document.getElementById('fileInput')?.click()}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                <UploadIcon className="w-5 h-5 mr-2" />
                Browse Files
              </Button>
            </CardContent>
          </Card>

          {/* File List */}
          {files.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Uploaded Files ({files.length})</CardTitle>
                  <CardDescription>
                    Review your files before analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {files.map((fileObj) => (
                    <div
                      key={fileObj.id}
                      className="flex items-center gap-4 p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border"
                    >
                      {fileObj.preview ? (
                        <img
                          src={fileObj.preview}
                          alt={fileObj.file.name}
                          className="w-16 h-16 rounded object-cover"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                          {getFileIcon(fileObj.file.type)}
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">
                          {fileObj.file.name}
                        </p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {(fileObj.file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                        {fileObj.uploading && (
                          <Progress value={fileObj.progress} className="mt-2" />
                        )}
                        {fileObj.analyzed && (
                          <div className="flex items-center gap-1 mt-2 text-sm text-green-600 dark:text-green-400">
                            <CheckCircle className="w-4 h-4" />
                            Analyzed
                          </div>
                        )}
                      </div>
                      {!fileObj.uploading && !fileObj.analyzed && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFile(fileObj.id)}
                        >
                          <X className="w-5 h-5" />
                        </Button>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="mt-6 flex justify-end gap-4">
                <Button
                  variant="outline"
                  onClick={() => setFiles([])}
                  disabled={files.some((f) => f.uploading)}
                >
                  Clear All
                </Button>
                <Button
                  onClick={analyzeDocuments}
                  disabled={files.some((f) => f.uploading)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <Brain className="w-5 h-5 mr-2" />
                  Analyze Documents
                </Button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
