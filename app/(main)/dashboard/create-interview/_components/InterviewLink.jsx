import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Calendar, Clock, Copy, List, Mail, MailCheck, Plus, Slack } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { toast } from 'sonner'
import { FaWhatsapp} from 'react-icons/fa'

function InterviewLink({ interview_id, formData }) {

  const url= process.env.NEXT_PUBLIC_HOST_URL+'/'+interview_id

  const GetInterviewUrl = () => {
    return url;
  }

  const onCopyLink = async() => {
    await navigator.clipboard.writeText(url);
    toast("Link Copied")
  }

  return (
    <div className='flex flex-col items-center justify-center mt-10'>
        <Image src='/check.png' alt='check' width={200} height={200} className='rounded-full w-[50px] h-[50px]' />
        <h2 className='text-lg font-bold mt-4'>Your AI Interview is Ready!</h2>
        <p className='mt-3'>Share this link with your candidates to start the interview process</p>

        <div className='w-full p-7 mt-6 rounded-lg bg-white'>
          <div className='flex items-center justify-between'>
            <h2 className='font-bold'>Interview Link</h2>
            <h2 className='p-1 px-2 bg-blue-50 rounded-4xl text-primary'>Valid for 30 Days</h2>
          </div>
          <div className='mt-3 flex gap-3 items-center'>
              <Input disabled={true} defaultValue={GetInterviewUrl()} />
              <Button onClick={() => onCopyLink()}><Copy /> Copy Link</Button>
          </div>
          <hr className='my-5' />
          <div className='flex gap-5'>
            <h2 className='text-xs text-gray-500 flex gap-2 items-center'><Clock className='w-4 h-4' /> 30 Min {formData?.duration}</h2>
            <h2 className='text-xs text-gray-500 flex gap-2 items-center'><List className='w-4 h-4' /> 10 Questions </h2>
            {/* <h2 className='text-xs text-gray-500 flex gap-2 items-center'><Calendar className='w-4 h-4' /> 30 Min {formData?.duration}</h2> */}
          </div>
        </div>

        <div className='mt-7 bg-white p-5 rounded-lg w-full'>
          <h2 className='font-bold'>Share via</h2>
          <div className='flex gap-7 mt-2 justify-around'>
            <Button variant='outline'><Mail /> Email</Button>
            <Button variant='outline'><Slack /> Slack</Button>
            <Button variant='outline'><FaWhatsapp /> WhatsApp</Button>
          </div>
        </div>
        <div className='w-full flex gap-5 justify-between mt-6'>
          <Link href={'/dashboard'}>
          <Button variant='outline'><ArrowLeft /> Back to Dashboard</Button>
          </Link>
          <Link href={'/create-interview'}>
          <Button><Plus /> Create New Interview</Button>
          </Link>
        </div>
    </div>
  )
}

export default InterviewLink