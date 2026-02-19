import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Input } from '../components/ui/input.jsx';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog.jsx';
import { Label } from '../components/ui/label.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select.jsx';
import { Upload, Eye, Download, FileText, Search, Filter, X, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { getDocuments, uploadDocument as uploadDocApi, downloadDocument, deleteDocument, verifyDocument as verifyDocApi, viewDocument } from '../../api/documents';
import { useAuth } from '../context/AuthContext.jsx';

export const Documents = () => {
  const { user } = useAuth();
  const isAdmin = user?.role?.toLowerCase() === 'admin' || user?.role?.toLowerCase() === 'manager' || user?.role?.toLowerCase() === 'hr';
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewingDocument, setViewingDocument] = useState(null);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [docType, setDocType] = useState('contract');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const isManager = user?.role?.toLowerCase() === 'manager';

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const res = await getDocuments();
      setDocuments(res.data.data || []);
    } catch (err) {
      console.error("Failed to fetch documents", err);

    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      verified: 'bg-green-50 text-green-700 border-green-200',
      pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
      rejected: 'bg-red-50 text-red-700 border-red-200',
    };
    return variants[status?.toLowerCase()] || variants.pending;
  };

  const filteredDocuments = documents.filter((doc) =>
    doc.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (doc.fileType && doc.fileType.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleView = async (doc) => {
    try {
      toast.info(`Opening ${doc.fileName}...`);
      const response = await viewDocument(doc.id);
      const blob = new Blob([response.data], { type: doc.fileType || 'application/pdf' });
      const fileURL = URL.createObjectURL(blob);
      window.open(fileURL, '_blank');
    } catch (err) {
      console.error(err);
      toast.error("Failed to view document");
    }
  };

  const handleDownload = async (doc) => {
    try {
      toast.info(`Preparing ${doc.fileName}...`);
      const response = await downloadDocument(doc.id);
      const blob = new Blob([response.data], { type: doc.fileType || 'application/octet-stream' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', doc.fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      toast.success('Download started');
    } catch (err) {
      console.error(err);
      toast.error("Failed to download document");
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      toast.error("Please select a file first");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('description', docType);

    try {
      await uploadDocApi(formData);
      toast.success('Document uploaded successfully!');
      setUploadDialogOpen(false);
      setSelectedFile(null);
      fetchDocuments();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to upload document");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this document?")) return;
    try {
      await deleteDocument(id);
      toast.success("Document deleted");
      fetchDocuments();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete document");
    }
  };

  const handleVerify = async (id, status) => {
    try {
      await verifyDocApi(id, status);
      toast.success(`Document ${status.toLowerCase()} successfully`);
      fetchDocuments();
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 text-transparent bg-clip-text">
          Document Management
        </h1>
        {!isManager && (
          <Dialog open={uploadDialogOpen} onOpenChange={(open) => {
            setUploadDialogOpen(open);
            if (!open) setSelectedFile(null);
          }}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-teal-600 hover:bg-teal-700">
                <Upload className="w-4 h-4" />
                Upload Document
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Upload New Document</DialogTitle>
                <DialogDescription>
                  Add a new document to your profile.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="docType">Document Type</Label>
                  <Select value={docType} onValueChange={setDocType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select document type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ID Proof">ID Proof</SelectItem>
                      <SelectItem value="Contract">Contract</SelectItem>
                      <SelectItem value="NDA">NDA</SelectItem>
                      <SelectItem value="Certificate">Certificate</SelectItem>
                      <SelectItem value="Experience Letter">Experience Letter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="file-upload">Choose File</Label>
                  <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".pdf,.jpg,.jpeg,.png"
                  />
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                        setSelectedFile(e.dataTransfer.files[0]);
                      }
                    }}
                    className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer group hover:bg-gray-50 dark:hover:bg-gray-800/50 ${selectedFile
                      ? 'border-teal-500 bg-teal-50/50 dark:bg-teal-900/20'
                      : 'border-gray-200 hover:border-teal-400 dark:border-gray-800'
                      }`}
                  >
                    <Upload className={`w-10 h-10 mx-auto mb-2 transition-transform group-hover:-translate-y-1 ${selectedFile ? 'text-teal-600' : 'text-gray-400'}`} />
                    {selectedFile ? (
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-teal-700 dark:text-teal-400 truncate max-w-xs mx-auto">
                          {selectedFile.name}
                        </p>
                        <p className="text-xs text-teal-600/70">
                          {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    ) : (
                      <>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Click to browse or <span className="underline decoration-teal-600 underline-offset-2">drag & drop</span> files here
                        </p>
                        <p className="text-xs text-gray-400 mt-2">
                          Supported formats: PDF, JPG, PNG (Max 10MB)
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setUploadDialogOpen(false)}>
                  Cancel
                </Button>
                <Button
                  className="flex-1 bg-teal-600 hover:bg-teal-700"
                  onClick={handleUpload}
                  disabled={uploading || !selectedFile}
                >
                  {uploading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Uploading...
                    </>
                  ) : 'Upload Document'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search documents..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-10 h-10 text-teal-600 animate-spin mb-4" />
          <p className="text-gray-500">Loading your documents...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDocuments.map((doc) => (
              <Card key={doc.id} className="hover:shadow-lg transition-all duration-300 border-gray-100 dark:border-gray-800">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-900/20 flex items-center justify-center">
                      <FileText className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge variant="outline" className={getStatusBadge(doc.status || 'pending')}>
                        {doc.status || 'Pending'}
                      </Badge>
                      {(isAdmin || doc.uploadedBy === user?.email) && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                          onClick={() => handleDelete(doc.id)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white truncate" title={doc.fileName}>
                      {doc.fileName}
                    </h3>
                    <p className="text-xs text-teal-600 dark:text-teal-400 font-medium uppercase mt-0.5">
                      {doc.description || 'Document'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-gray-500 bg-gray-50 dark:bg-gray-800/50 p-2 rounded-lg">
                    <div className="flex flex-col">
                      <span className="text-gray-400 capitalize">Uploaded On</span>
                      <span className="font-medium">{new Date(doc.uploadDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-gray-400 capitalize">Filesize</span>
                      <span className="font-medium">{(doc.fileSize / 1024).toFixed(1)} KB</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 pt-2">
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 gap-1.5" onClick={() => handleView(doc)}>
                        <Eye className="w-3.5 h-3.5" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 gap-1.5" onClick={() => handleDownload(doc)}>
                        <Download className="w-3.5 h-3.5" />
                        Download
                      </Button>
                    </div>

                    {isAdmin && doc.status?.toLowerCase() === 'pending' && (
                      <div className="flex gap-2">
                        <Button
                          className="flex-1 bg-green-600 hover:bg-green-700 h-8 text-xs font-bold"
                          size="sm"
                          onClick={() => handleVerify(doc.id, 'VERIFIED')}
                        >
                          Approve
                        </Button>
                        <Button
                          variant="destructive"
                          className="flex-1 h-8 text-xs font-bold"
                          size="sm"
                          onClick={() => handleVerify(doc.id, 'REJECTED')}
                        >
                          Reject
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredDocuments.length === 0 && (
            <div className="text-center py-20 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border-2 border-dashed border-gray-100 dark:border-gray-800">
              <div className="w-20 h-20 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                <FileText className="w-10 h-10 text-gray-300" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">No documents found</h3>
              <p className="text-gray-500 mt-1">Try adjusting your search or upload a new file.</p>
              {!isManager && (
                <Button
                  variant="link"
                  className="mt-4 text-teal-600 hover:text-teal-700"
                  onClick={() => setUploadDialogOpen(true)}
                >
                  Upload your first document
                </Button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};



