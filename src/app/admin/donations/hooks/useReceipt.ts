import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { adminService } from '@/services/adminService';
import type { Donation } from '@/types/admin';

/** One gift's receipt picture, with the amount and day the admin can correct. */
export function useReceipt(donation: Donation) {
  const [amount, setAmount] = useState(String(donation.amount));
  const [date, setDate] = useState(donation.date);
  const proof = useQuery({
    queryKey: ['admin', 'donation-proof', donation.id],
    queryFn: () => adminService.getDonationProof(donation.id),
    enabled: !!donation.has_proof,
    // Not kept in memory once the window is closed.
    gcTime: 0,
  });
  const pesos = Number(amount);
  return {
    amount,
    setAmount,
    date,
    setDate,
    proof: proof.data,
    failed: proof.isError,
    tryAgain: () => void proof.refetch(),
    /** The picture was seen, or it was deleted after its 12 months. */
    canDecide: !!proof.data || !donation.has_proof,
    /** What to save, or null while the amount or day isn't right. */
    found: pesos > 0 && date ? { amount: pesos, date } : null,
  };
}
