import FileUpLoader from '@/components/fileUploader/index'
import Layout from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useUserAuth } from '@/context/userAuthContext'
import React from 'react'
import { FileEntry, Post } from '../types'

interface ICreatePostProps {}


const CreatePost: React.FunctionComponent<ICreatePostProps> = () => {
  const {user } = useUserAuth();
  const [fileEntry, setFileEntry] = React.useState<FileEntry>({
    files: []
  });



  const [post, setPost] = React.useState<Post>({
    caption: "",
    photos: [],
    likes: 0,
    userlikes : [],
    userId: null,
    date: new Date(),
  });

  const handleSubmit = async (e: React.MouseEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Upload File Entry : ", fileEntry);
    console.log("The create post is : ", post);
  };

  return (
    <Layout>
      <div className='flex justify-center'>
        <div className='border max-w-3xl w-full'>
          <h3 className='bg-slate-800 text-white text-center text-lg p-2'>Create Post</h3>
          <div className='p-8'>
            <form onSubmit={handleSubmit}>
              <div className='flex flex-col'>
                <Label className='mb-4' htmlFor='caption'>
                  Photo Caption
                </Label>
                <Textarea 
                  className='mb-4'
                  id="caption"
                  placeholder="what's in your photo"
                  value={post.caption}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                    setPost({ ...post, caption: e.target.value})
                  }}
                />
              </div>
              <div className='flex flex-col mb-4'>
                <Label className='mb-4' htmlFor='photo'>
                  Photos
                </Label>
                {/* <FileUpLoaders files={photos} onChange={setPhotos}/> */}
                <FileUpLoader fileEntry={fileEntry} onChange={setFileEntry}/>
              </div>
              <Button className='mb-4 w-32' type='submit'>Post</Button>
            </form>
          </div>

        </div>

      </div>
    </Layout>
  )
}

export default CreatePost