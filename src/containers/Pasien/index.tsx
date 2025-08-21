'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { Patient } from '@/app/types/types'

import { Button } from '@/components/ui/button'

import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

import {
    Card,
    CardContent,
} from '@/components/ui/card'

import PasienForm from '@/components/PasienForm'
import PasienSearch from '@/components/PasienSearch'
import PasienSort from '@/components/PasienSort'
import PasienPagination from '@/components/PasienPagination'
import Formatter from '@/components/Formatter'

export default function Pasien() {
    const [patients, setPatients] = useState<Patient[]>([])
    const [loading, setLoading] = useState(false)
    const [showForm, setShowForm] = useState(false)

    const [searchTerm, setSearchTerm] = useState('')
    const [sortBy, setSortBy] = useState('name-asc')
    const [currentPage, setCurrentPage] = useState(1)
    const pageSize = 5

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                setTimeout(async () => {
                    const res = await fetch('/api.json')
                    const data = await res.json()
                    setPatients(data)
                    setLoading(false)
                }, 1000)
            } catch (error) {
                console.error('Failed to fetch patients:', error)
            }
        }

        fetchData()
    }, [])

    const handleAddPatient = (newPatient: Patient) => {
        setPatients((prev) => [...prev, { ...newPatient, id: prev.length + 1 }])
        setShowForm(false)
    }

    // Filtering & Sorting
    const filteredPatients = useMemo(() => {
        const result = patients.filter(
            (p) =>
                p.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.nik.includes(searchTerm)
        )

        if (sortBy === 'name-asc') {
            result.sort((a, b) => a.nama.localeCompare(b.nama))
        } else if (sortBy === 'name-desc') {
            result.sort((a, b) => b.nama.localeCompare(a.nama))
        } else if (sortBy === 'date-asc') {
            result.sort((a, b) => new Date(a.tanggalMasuk).getTime() - new Date(b.tanggalMasuk).getTime())
        } else if (sortBy === 'date-desc') {
            result.sort((a, b) => new Date(b.tanggalMasuk).getTime() - new Date(a.tanggalMasuk).getTime())
        }

        return result
    }, [patients, searchTerm, sortBy])

    const totalPages = Math.ceil(filteredPatients.length / pageSize)
    const paginatedPatients = filteredPatients.slice((currentPage - 1) * pageSize, currentPage * pageSize)

    return (
        <div className="p-4">
            {loading ? (
                <div className="mt-4">
                    <Skeleton height={30} />
                </div>
            ) : (
                <div className='flex flex-row justify-between items-center mb-4'>
                    <h1 className="text-xl font-bold mb-4">Daftar Pasien</h1>
                    <Button className="mb-4 hover:bg-transparent hover:text-black hover:ring-1 transition-colors duration-300" onClick={() => setShowForm(true)}>
                        Tambah Pasien
                    </Button>
                </div>
            )}

            {showForm && (
                <PasienForm
                    onClose={() => setShowForm(false)}
                    onAddPatient={handleAddPatient}
                />
            )}

            {/* Search & Sort */}
            {loading ? (
                <div className="mt-4">
                    <Skeleton count={2} height={40} />
                </div>
            ) : (
                <div className='flex flex-col gap-4 mb-4'>
                    <PasienSearch
                        searchTerm={searchTerm}
                        onSearch={setSearchTerm}
                    />
                    <PasienSort
                        sortBy={sortBy}
                        onSortChange={setSortBy}
                    />
                </div>
            )}

            {/* List */}
            {loading ? (
                <div className="text-center mt-4">
                    <Skeleton count={3} height={40} />
                </div>
            ) : (
                <ul className="space-y-4">
                    {paginatedPatients.map((p) => (
                        <Card key={p.id} className="shadow-md py-5 hover:shadow-lg transition-shadow duration-300">
                            <CardContent>
                                <p><strong>Nama:</strong> {p.nama}</p>
                                <p><strong>NIK:</strong> {p.nik}</p>
                                <p><strong>Diagnosa:</strong> {p.diagnosa}</p>
                                <p><strong>Tanggal Masuk:</strong> {Formatter(p.tanggalMasuk)}</p>
                                <p><strong>Dokter:</strong> {p.dokter}</p>
                                <p><strong>Ruangan:</strong> {p.ruangan}</p>
                            </CardContent>
                        </Card>
                    ))}
                </ul>
            )}

            {/* Pagination */}
            {loading ? (
                <div className="text-center mt-4">
                    <Skeleton count={1} height={40} />
                </div>
            ) : (
                <PasienPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            )}
        </div>
    )
}
