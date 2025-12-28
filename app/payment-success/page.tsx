'use client';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';


function PaymentSuccess() {
	const searchParams = useSearchParams();
	const amount = searchParams.get('amount');
	const paymentIntent = searchParams.get('payment_intent');

	return (
		<div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50 px-4'>
			<div className='max-w-md w-full text-center'>
				<div className='mb-8'>
					<CheckCircle className='w-20 h-20 text-green-600 mx-auto animate-bounce' />
				</div>

				<h1 className='text-4xl font-bold text-gray-900 mb-2'>
					Payment Successful!
				</h1>
				<p className='text-gray-600 mb-8'>
					Your payment has been processed successfully.
				</p>

				<div className='bg-white rounded-lg shadow-md p-6 mb-8 space-y-4'>
					{amount && (
						<div className='flex justify-between items-center border-b pb-3'>
							<span className='text-gray-600'>Amount Paid:</span>
							<span className='text-2xl font-bold text-green-600'>
								${amount}
							</span>
						</div>
					)}
					{paymentIntent && (
						<div className='flex justify-between items-center'>
							<span className='text-gray-600'>Transaction ID:</span>
							<span className='text-sm font-mono text-gray-500 truncate'>
								{paymentIntent}
							</span>
						</div>
					)}
				</div>

				<div className='space-y-3'>
					<Link
						href='/'
						className='block bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition'>
						Return Home
					</Link>
					<Link
						href='/orders'
						className='block bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold py-3 px-6 rounded-lg transition'>
						View Orders
					</Link>
				</div>
			</div>
		</div>
	);
}

export default PaymentSuccess;
