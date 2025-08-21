'use client'

import React from 'react'

interface PasienPaginationProps {
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
}

export default function PasienPagination({ currentPage, totalPages, onPageChange }: PasienPaginationProps) {
    return (
        <div className='flex justify-center items-center gap-3 mt-4 mb-5'>
            <button
                className='px-4 py-1 bg-transparent ring-1 rounded-lg ring-gray-200 text-gray-600 font-semibold hover:bg-gray-100 transition-colors duration-300'
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
            >
                Prev
            </button>
            <span className='font-semibold text-gray-600'>
                Page {currentPage} of {totalPages}
            </span>
            <button
                className='px-4 py-1 bg-transparent ring-1 rounded-lg ring-gray-200 text-gray-600 font-semibold hover:bg-gray-100 transition-colors duration-300'
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
            >
                Next
            </button>
        </div>
    )
}