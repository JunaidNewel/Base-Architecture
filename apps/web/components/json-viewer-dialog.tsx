'use client';

import { useState } from 'react';
import _ from 'lodash';
import { Button } from '@workspace/ui/components/button';
import { LoaderPinwheelIcon } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@workspace/ui/components/dialog';

interface JsonViewerDialogProps {
  title: string;
  json: string | null;
  loading: boolean;
  trigger: React.ReactNode;
}

export function JsonViewerDialog({ title, json, loading, trigger }: JsonViewerDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Attempt to parse JSON safely
  const parsedJson = _.attempt(JSON.parse, json);
  const displayJson = _.isError(parsedJson) ? json : parsedJson;

  // Function to download JSON
  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(displayJson, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${title.replace(/\s+/g, '_').toLowerCase()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[800px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="mt-4 bg-muted p-4 rounded-md overflow-auto max-h-[60vh]">
          {loading ? (
            <div className="flex justify-center items-center">
              <LoaderPinwheelIcon className="animate-spin text-xl" />
            </div>
          ) : (
            <pre className="text-sm">{JSON.stringify(displayJson, null, 2)}</pre>
          )}
        </div>
        {!loading && (
          <div className="flex justify-end mt-4">
            <Button variant="outline" onClick={handleDownload}>Download JSON</Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
