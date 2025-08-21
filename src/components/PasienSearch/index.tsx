'use client'

import React from 'react'
import { Input } from '../ui/input'

interface PasienSearchProps {
    searchTerm: string
    onSearch: (value: string) => void
}

export default function PasienSearch({ searchTerm, onSearch }: PasienSearchProps) {
    return (
        <div>
            <Input
                type="text"
                placeholder="Cari berdasarkan nama atau NIK..."
                value={searchTerm}
                onChange={(e) => onSearch(e.target.value)}
                className="w-full"
            />
        </div>
    )
}