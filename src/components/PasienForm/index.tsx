'use client'

import React, { useState } from 'react'
import { Patient } from '@/app/types/types'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'

import { toast } from 'sonner'

import { Input } from '@/components/ui/input'
import { Label } from '@radix-ui/react-label'

import { 
    Card,
    CardContent,
    CardFooter
} from '@/components/ui/card'

import {
    Form,
    FormField,
    FormItem,
    FormControl,
    FormMessage
} from '@/components/ui/form'

interface PasienFormProps {
    onClose: () => void
    onAddPatient?: (patient: Patient) => void
}

interface FormData {
    nama: string
    nik: string
    diagnosa: string
    tanggalMasuk: string
    dokter: string
    ruangan: string
}

export default function PasienForm({ onClose, onAddPatient }: PasienFormProps) {
  const [loading, setLoading] = useState(false)

  const form = useForm<FormData>({
    mode: 'onChange',
    defaultValues: {
      nama: '',
      nik: '',
      diagnosa: '',
      tanggalMasuk: '',
      dokter: '',
      ruangan: ''
    }
  })

  const onSubmit = async (data: FormData) => {
    const newPatient: Patient = {
        id: Date.now(),
        ...data
    }
    try {
        setLoading(true)
        setTimeout(() => {
            if (onAddPatient) {
              onAddPatient(newPatient)
            }
            toast.success('Pasien berhasil ditambahkan!')
            form.reset()
            setLoading(false)
        }, 1000)
    } catch (error) {
        console.error('Error adding patient:', error)
    }

}

  return (
    <div className='fixed inset-0 bg-white bg-opacity-50 flex items-center justify-center'>
        <div className='p-6 rounded-lg w-full max-w-md'>
            <h2 className='text-2xl font-bold mb-4'>
                Form Tambah Pasien
            </h2>

            <Card>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <CardContent className='space-y-3'>
                            <div>
                                {/* Nama */}
                                <FormField
                                    control={form.control}
                                    name="nama"
                                    rules={{
                                        required: "Nama wajib diisi!",
                                        pattern: {
                                            value: /^[A-Za-zÀ-ÿ\s]+$/,
                                            message: "Nama hanya boleh huruf!"
                                        }
                                    }}
                                    render={({ field }) => (
                                        <FormItem>
                                            <div className='relative w-full'>
                                                <Label>Nama</Label>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Nama Pasien"
                                                        className="rounded-md text-base"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </div>
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <div>
                                {/* NIK */}
                                <FormField
                                    control={form.control}
                                    name="nik"
                                    rules={{
                                        required: "NIK wajib diisi!",
                                        minLength: { value: 16, message: "NIK harus 16 digit" },
                                        maxLength: { value: 16, message: "NIK harus 16 digit" },
                                        pattern: {
                                            value: /^[0-9]+$/,
                                            message: "NIK hanya boleh berisi angka"
                                        }
                                    }}
                                    render={({ field }) => (
                                        <FormItem>
                                            <div className='relative w-full'>
                                                <Label>NIK</Label>
                                                <FormControl>
                                                    <Input
                                                        placeholder="NIK Pasien"
                                                        maxLength={16}
                                                        className="rounded-md text-base"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </div>
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <div>
                                {/* Diagnosa */}
                                <FormField
                                    control={form.control}
                                    name="diagnosa"
                                    rules={{
                                        required: "Diagnosa wajib diisi!",
                                        pattern: {
                                            value: /^[A-Za-zÀ-ÿ\s]+$/,
                                            message: "Diagnosa hanya boleh huruf!"
                                        }
                                    }}
                                    render={({ field }) => (
                                        <FormItem>
                                            <div className='relative w-full'>
                                                <Label>Diagnosa</Label>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Diagnosa Pasien"
                                                        className="rounded-md text-base"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </div>
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <div>
                                {/* Tanggal Masuk */}
                                <FormField
                                    control={form.control}
                                    name="tanggalMasuk"
                                    render={({ field }) => (
                                        <FormItem>
                                            <div className='relative w-full'>
                                                <Label>Tanggal Masuk</Label>
                                                <FormControl>
                                                    <Input
                                                        type="date"
                                                        required
                                                        className="rounded-md text-base"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </div>
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <div>
                                {/* Dokter */}
                                <FormField
                                    control={form.control}
                                    name="dokter"
                                    rules={{
                                        required: "Nama dokter wajib diisi!",
                                        pattern: {
                                            value: /^[A-Za-zÀ-ÿ\s.]+$/,
                                            message: "Nama dokter hanya boleh huruf!"
                                        }
                                    }}
                                    render={({ field }) => (
                                        <FormItem>
                                            <div className='relative w-full'>
                                                <Label>Dokter</Label>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Nama Dokter"
                                                        className="rounded-md text-base"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </div>
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <div>
                                {/* Ruangan */}
                                <FormField
                                    control={form.control}
                                    name="ruangan"
                                    rules={{
                                        required: "Ruangan wajib diisi!",
                                        pattern: {
                                            value: /^[A-Za-z0-9\s-]+$/,
                                            message: "Ruangan hanya boleh huruf, angka, spasi, dan tanda strip (-)"
                                        }
                                    }}
                                    render={({ field }) => (
                                        <FormItem>
                                            <div className='relative w-full'>
                                                <Label>Ruangan</Label>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Ruangan Pasien"
                                                        className="rounded-md text-base"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </div>
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </CardContent>

                        <CardFooter className='space-x-3 mt-5'>
                            <Button type="submit" className="mr-2 hover:bg-transparent hover:text-black hover:ring-1 transition-colors duration-300">
                                {loading ? 'Menambahkan...' : 'Tambah Pasien'}
                            </Button>
                            <Button variant="secondary" className='hover:bg-black hover:text-white transition-colors duration-300' onClick={onClose}>
                                Tutup
                            </Button>
                        </CardFooter>
                    </form>
                </Form>
            </Card>
        </div>
    </div>
  )
}