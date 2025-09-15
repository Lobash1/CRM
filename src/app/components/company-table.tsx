'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import {Company, getCompanies} from '@/lib/api';
import CompanyRow from '@/app/components/company-row';

export type CompanyTableProps = object

const headers = [
    'Category',
    'Company',
    'Status',
    'Promotion',
    'Country',
    'Joined date',
];

export default function CompanyTable({}: CompanyTableProps) {
    const { data } = useQuery<Company[]>({
        queryKey: ['companies'],
        queryFn: () => getCompanies(),
        staleTime: 10_1000,
    });

    return (
        <div className="py-8 px-10 bg-gray-100">
            <table className="table-auto w-full border-separate border-spacing-y-2">
                <thead>
                <tr>
                    {headers.map((header) => (
                        <th key={header} className="pb-5 text-sm font-light text-gray-900">
                            {header}
                        </th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {data?.map((company: Company) => (
                    <CompanyRow key={company.id} company={company} />
                ))}
                </tbody>
            </table>
        </div>
    );
}