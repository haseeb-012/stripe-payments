'use client';
import CheckoutPage from '@/components/Checkout';
import { convertToSubcurrency } from '@/lib/convertToSubcurrency';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

if (process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY === undefined) {
	throw new Error('NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is not defined');
}
const stripePromise = loadStripe(
	process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
);

export default function Home() {
	const amount = 19.99;
	return (
		<main className='min-h-screen bg-slate-950 flex items-center justify-center p-4'>
			<div className='w-full max-w-md'>
				<div className='bg-linear-to-tr from-blue-600 via-purple-600 to-pink-600 rounded-2xl shadow-2xl p-8 text-white'>
					<div className='mb-8 text-center'>
						<h1 className='text-5xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300'>
						Haseeb
						</h1>
						<p className='text-lg text-gray-200'>
							has requested
							<span className='block text-3xl font-bold mt-2 text-white'>
								${amount}
							</span>
						</p>
					</div>

					<Elements
						stripe={stripePromise}
						options={{
							mode: 'payment',
							amount: convertToSubcurrency(amount),
							currency: 'usd',
						}}>
						<CheckoutPage amount={amount} />
					</Elements>
				</div>
			</div>
		</main>
	);
}
