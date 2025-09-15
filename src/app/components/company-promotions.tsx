'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getPromotions } from '@/lib/api';
import Promotion from '@/app/components/promotion';
import type { Promotion as PromotionType } from '@/lib/api';

export interface CompanyPromotionsProps {
    companyId: string;
}


export function CompanyPromotions({
                                      companyId,
                                  }: CompanyPromotionsProps) {
    const { data } = useQuery<PromotionType[]>({
        queryKey: ['promotions', companyId],
        queryFn: () => getPromotions({ companyId }),
        staleTime: 10_000,
    });

    return (
        <div className="grid grid-cols-12 gap-5">
            {data?.map((promotion: PromotionType) => (
                <div key={promotion.id} className="col-span-4">
                    <Promotion promotion={promotion} />
                </div>
            ))}
        </div>
    );}
