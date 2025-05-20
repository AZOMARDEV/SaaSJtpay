import React from 'react'
import Container from '../ui/Container'

const FeaturesMaroc = () => {
	return (
		<div className="bg-white py-16 sm:py-24">
			<Container>
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
						Solutions de paiement adaptées au Maroc
					</h2>
					<p className="mx-auto mt-4 max-w-xl text-lg text-gray-500">
						Notre plateforme est spécialement conçue pour les entreprises marocaines, avec des méthodes de paiement locales et une conformité aux réglementations nationales.
					</p>
				</div>
				<div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
					{/* Fonctionnalité 1 */}
					<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
						<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-green-100 text-green-600">
							{/* Icône */}
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
								<path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
							</svg>
						</div>
						<h3 className="text-lg font-medium text-gray-900">Cartes bancaires marocaines</h3>
						<p className="mt-2 text-gray-500">
							Acceptez les paiements par cartes bancaires marocaines, y compris les cartes CMI, Visa et Mastercard émises au Maroc.
						</p>
					</div>

					{/* Fonctionnalité 2 */}
					<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
						<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-green-100 text-green-600">
							{/* Icône */}
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
								<path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
							</svg>
						</div>
						<h3 className="text-lg font-medium text-gray-900">Paiement mobile</h3>
						<p className="mt-2 text-gray-500">
							Intégrez les solutions de paiement mobile populaires au Maroc comme Chaabi Pay, Wafacash, et les portefeuilles électroniques locaux.
						</p>
					</div>

					{/* Fonctionnalité 3 */}
					<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
						<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-green-100 text-green-600">
							{/* Icône */}
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
								<path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
							</svg>
						</div>
						<h3 className="text-lg font-medium text-gray-900">Conformité réglementaire</h3>
						<p className="mt-2 text-gray-500">
							Notre solution est conforme aux réglementations marocaines, y compris les exigences de Bank Al-Maghrib et de l'ANRT.
						</p>
					</div>

					{/* Fonctionnalité 4 */}
					<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
						<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-green-100 text-green-600">
							{/* Icône */}
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
								<path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
							</svg>
						</div>
						<h3 className="text-lg font-medium text-gray-900">Support du Dirham marocain</h3>
						<p className="mt-2 text-gray-500">
							Traitez les paiements en Dirhams (MAD) avec une gestion complète des devises et des taux de change.
						</p>
					</div>

					{/* Fonctionnalité 5 */}
					<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
						<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-green-100 text-green-600">
							{/* Icône */}
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
								<path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
							</svg>
						</div>
						<h3 className="text-lg font-medium text-gray-900">Facturation conforme</h3>
						<p className="mt-2 text-gray-500">
							Générez des factures conformes aux exigences fiscales marocaines, avec support pour la TVA et les identifiants fiscaux locaux.
						</p>
					</div>

					{/* Fonctionnalité 6 */}
					<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
						<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-green-100 text-green-600">
							{/* Icône */}
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
								<path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
							</svg>
						</div>
						<h3 className="text-lg font-medium text-gray-900">Support en arabe et français</h3>
						<p className="mt-2 text-gray-500">
							Interface et support client disponibles en arabe et en français, les deux langues principales du Maroc.
						</p>
					</div>
				</div>
			</Container>
		</div>
	)
}

export default FeaturesMaroc
