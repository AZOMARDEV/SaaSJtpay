import React from 'react'
import Container from '../ui/Container'
import Button from '../ui/Button'

const GymCTA = () => {
	return (
		<div id="contact" className="bg-red-700">
			<Container>
				<div className="py-12 px-6 sm:px-8 sm:py-16 lg:flex lg:items-center lg:justify-between">
					<h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
						<span className="block">Prêt à transformer votre corps ?</span>
						<span className="block text-red-200">Rejoignez AtlasFit dès aujourd'hui et commencez votre parcours fitness.</span>
					</h2>
					<div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
						<div className="inline-flex rounded-md shadow">
							<Button href="/register" className="bg-white !text-red-600 !hover:bg-red-50">
								Essai Gratuit
							</Button>
						</div>
						<div className="ml-3 inline-flex rounded-md shadow">
							<Button href="/contact" className="bg-white !text-red-600 !hover:bg-red-50">
								Nous Contacter
							</Button>
						</div>
					</div>
				</div>
			</Container>
		</div>
	)
}

export default GymCTA
