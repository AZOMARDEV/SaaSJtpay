import React from 'react'
import Container from '../ui/Container'

const Features = () => {
	return (
		<div className="bg-white py-16 sm:py-24">
			<Container>
				<div className="mx-auto max-w-3xl text-center">
					<h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
						Tout ce dont vous avez besoin pour gérer vos abonnements
					</h2>
					<p className="mx-auto mt-4 max-w-xl text-lg text-gray-500">
						Notre plateforme vous offre tous les outils nécessaires pour créer, gérer et optimiser votre activité d’abonnement.
					</p>
				</div>
				<div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
					{/* Fonctionnalité 1 */}
					<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
						<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-blue-100 text-blue-600">
							{/* Icône */}
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
								<path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
							</svg>
						</div>
						<h3 className="text-lg font-medium text-gray-900">Options de paiement flexibles</h3>
						<p className="mt-2 text-gray-500">
							Acceptez les paiements par cartes bancaires, virements, et portefeuilles numériques. Support multi-devises.
						</p>
					</div>

					{/* Fonctionnalité 2 */}
					<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
						<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-blue-100 text-blue-600">
							{/* Icône */}
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
								<path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
							</svg>
						</div>
						<h3 className="text-lg font-medium text-gray-900">Analyses détaillées</h3>
						<p className="mt-2 text-gray-500">
							Suivez vos revenus, taux d’attrition et valeur client avec notre tableau de bord analytique puissant.
						</p>
					</div>

					{/* Fonctionnalité 3 */}
					<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
						<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-blue-100 text-blue-600">
							{/* Icône */}
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
								<path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
							</svg>
						</div>
						<h3 className="text-lg font-medium text-gray-900">Sécurité intégrée</h3>
						<p className="mt-2 text-gray-500">
							Infrastructure conforme PCI avec chiffrement de bout en bout et outils de prévention de la fraude.
						</p>
					</div>

					{/* Fonctionnalité 4 */}
					<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
						<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-blue-100 text-blue-600">
							{/* Icône */}
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
								<path strokeLinecap="round" strokeLinejoin="round" d="M13.5 16.875h3.375m0 0h3.375m-3.375 0V13.5m0 3.375v3.375M6 10.5h2.25a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v2.25A2.25 2.25 0 006 10.5zm0 9.75h2.25A2.25 2.25 0 0010.5 18v-2.25a2.25 2.25 0 00-2.25-2.25H6a2.25 2.25 0 00-2.25 2.25V18A2.25 2.25 0 006 20.25zm9.75-9.75H18a2.25 2.25 0 002.25-2.25V6A2.25 2.25 0 0018 3.75h-2.25A2.25 2.25 0 0013.5 6v2.25a2.25 2.25 0 002.25 2.25z" />
							</svg>
						</div>
						<h3 className="text-lg font-medium text-gray-900">Intégration API</h3>
						<p className="mt-2 text-gray-500">
							Intégrez facilement vos systèmes existants grâce à notre API complète et nos webhooks.
						</p>
					</div>

					{/* Fonctionnalité 5 */}
					<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
						<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-blue-100 text-blue-600">
							{/* Icône */}
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
								<path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125V6.75m-7.5 6.75h.008v.008H6.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3 6.75h2.25a2.25 2.25 0 012.25 2.25v6.75c0 1.243-.76 2.291-1.87 2.692M3 6.75V5.25a2.25 2.25 0 012.25-2.25h1.696a2.25 2.25 0 012.112 1.411l.256.768m1.377 3.386a48.64 48.64 0 013.74 2.952M16.5 12.75h2.25a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25h-6.75a2.25 2.25 0 00-2.25 2.25v.75m0 3.75v3.375a3.375 3.375 0 003.375 3.375h.375m7.125 0a2.25 2.25 0 01-2.25 2.25H10.5a2.25 2.25 0 01-2.25-2.25v-1.125" />
							</svg>
						</div>
						<h3 className="text-lg font-medium text-gray-900">Support 24/7</h3>
						<p className="mt-2 text-gray-500">
							Une équipe dédiée est disponible à tout moment pour répondre à vos questions et vous assister.
						</p>
					</div>

					{/* Fonctionnalité 6 */}
					<div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
						<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-blue-100 text-blue-600">
							{/* Icône */}
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
								<path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375a1.125 1.125 0 01-1.125 1.125h-9a1.125 1.125 0 01-1.125-1.125v-12a1.125 1.125 0 011.125-1.125H6.75m12 0v6.75a3 3 0 01-3 3h-1.5a3 3 0 01-3-3V8.25m6 0H9m3 0V6a3 3 0 013-3h2.25a3 3 0 013 3v11.25a3 3 0 01-3 3H15.75a3 3 0 01-3-3v-1.5a3 3 0 013-3h2.25z" />
							</svg>
						</div>
						<h3 className="text-lg font-medium text-gray-900">Personnalisation avancée</h3>
						<p className="mt-2 text-gray-500">
							Adaptez la plateforme à vos besoins spécifiques grâce à nos nombreuses options de personnalisation.
						</p>
					</div>
				</div>
			</Container>
		</div>
	)
}

export default Features
