import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FileUploaderRegular, type UploadCtxProvider } from '@uploadcare/react-uploader';
import '@uploadcare/react-uploader/core.css';
import { FileEntry } from '@/pages/types';
import { OutputFileEntry } from '@uploadcare/file-uploader';


import st from './FileUploader.module.scss';
import cssOverrides from './FileUploader.overrides.module.css';
// import cs from 'classnames';

interface IFileUploader {
  fileEntry: FileEntry;
  onChange: (fileEntry: FileEntry)=> void;
  // files: OutputFileEntry[];
  // theme: 'light' | 'dark';
}

interface IFileUploaders {

  files: OutputFileEntry[];
  onChange: (files: OutputFileEntry)=> void;
  // theme: 'light' | 'dark';
}

const localeDefinitionOverride = {
  en: {
    "upload-file": "Upload photo",
    "upload-files": 'Upload photos',
    "choose-file": 'Choose photo',
    "choose-files": 'Choose photos',
    "drop-files-here": 'Drop photos here',
    "select-file-source": 'Select photo source',
    "edit-image": 'Edit photo',
    "no-files": 'No photos selected',
    "caption-edit-file": 'Edit photo',
    "files-count-allowed": 'Only {{count}} {{plural:photo(count)}} allowed',
    "files-max-size-limit-error": 'Photo is too big. Max photo size is {{maxFileSize}}.',
    "header-uploading": 'Uploading {{count}} {{plural:photo(count)}}',
    "header-succeed": '{{count}} {{plural:photo(count)}} uploaded',
    "header-total": '{{count}} {{plural:photo(count)}} selected',
    "photo__one": 'photo',
    "photo__many": 'photos',
    "photo__other": 'photos',
  }
}




const FileUpLoader: React.FunctionComponent<IFileUploaders> = ({ files, onChange }) => {
  const [uploadedFiles, setUploadedFiles] = useState<OutputFileEntry<'success'>[]>([]);
  const ctxProviderRef = useRef<InstanceType<UploadCtxProvider>>(null);


  const resetUploaderState = () => ctxProviderRef.current?.uploadCollection.clearAll();

  // const handleModalCloseEvent = () => {
  //   resetUploaderState();

  //   onChange([...files, ...uploadedFiles])

  //   setUploadedFiles([]);
  // };


  const handleChangeEvent = (files) => {
    setUploadedFiles([...files.allEntries.filter(f => f.status === 'success')] as OutputFileEntry<'success'>[]);
  }

  const handleRemoveClicks = () => useCallback(
    (uuid: OutputFileEntry["uuid"]) =>
      onChange(files.filter(f => f.uuid !== uuid) ),
    [fileEntry.files, onChange]
  )

  const handleRemoveClick = useCallback(
    (uuid: OutputFileEntry['uuid']) => onChange(files.filter(f => f.uuid !== uuid)),
    [files, onChange],
  );

  useEffect(() => {
    const handleUploadEvent = (e: CustomEvent<OutputFileEntry[]>) => {
      if (e.detail) {
        console.log("The uploaded file event is ; ", e);
        setUploadedFiles([...e.detail]);
      }
    };
    ctxProviderRef.current?.addEventListener("data-output", handleUploadEvent);
    return () => {
      ctxProviderRef.current?.removeEventListener(
        "data-output",
        handleUploadEvent
      );
    };
  }, [setUploadedFiles]);

  return (
    <div>
        <FileUploaderRegular
        sourceList="local, url, camera, dropbox"
        classNameUploader="uc-light"
        pubkey="390b85614f8a7d7edd9e"
        imgOnly
        multiple
        removeCopyright
        confirmUpload={false}
        localeDefinitionOverride={localeDefinitionOverride}
        apiRef={ctxProviderRef}
        // onModalClose={handleModalCloseEvent}
        // onChange={handleChangeEvent}
        // className={cs(uploaderClassName)}
        // classNameUploader={cs(cssOverrides.fileUploader, { [st.darkModeEnabled]: theme === 'dark' })}
        />
        <div className='grid grid-cols-2 gap-4 mt-8'>
          {fileEntry.files.map((file)=> (
            <div className='relative' key={file.uuid}>
              <img src={`${file.cdnUrl}`} alt={file.uuid} />
              <div className='cursor-pointer flex justify-center absolute -right-2 -top-2 bg-white border-2 border-slate-800 rounded-full wi7 h-7'>
                {/* <button className='text-slate-800 text-center' type='button' onClick={() => handleRemoveClick(file.uuid)}>x</button> */}
              </div>
            </div>
          ))}

        </div>
    </div>
  );
}

export default FileUpLoader;