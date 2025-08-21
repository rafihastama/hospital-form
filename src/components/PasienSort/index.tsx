'use client'

import React from 'react'

import { 
    Select, 
    SelectContent, 
    SelectGroup, 
    SelectItem, 
    SelectTrigger, 
    SelectValue 
} from "@/components/ui/select"

interface PasienSortProps {
    sortBy: string
    onSortChange: (value: string) => void
}

export default function PasienSort({ sortBy, onSortChange }: PasienSortProps) {
    return (
        <Select value={sortBy} onValueChange={onSortChange}>
            <SelectTrigger className="w-full">
                <SelectValue placeholder="Urutkan berdasarkan" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectItem value="name-asc">Nama (A-Z)</SelectItem>
                    <SelectItem value="name-desc">Nama (Z-A)</SelectItem>
                    <SelectItem value="date-asc">Tanggal Masuk (Lama → Baru)</SelectItem>
                    <SelectItem value="date-desc">Tanggal Masuk (Baru → Lama)</SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}