import { useState } from 'react';
import Container from '../ui/Container';
import Card from '../ui/Card';
import Button from '../ui/Button';

type BillingFrequency = 'monthly' | 'annually';

interface PricingFeature {
  name: string;
  included: boolean;
}

interface PricingPlan {
  name: string;
  description: string;
  price: {
    monthly: number;
    annually: number;
  };
  features: PricingFeature[];
  cta: string;
  highlighted?: boolean;
}

export default function SubscriptionPlans() {
  const [frequency, setFrequency] = useState<BillingFrequency>('monthly');

  const plans: PricingPlan[] = [
    {
      name: 'Débutant',
      description: 'Parfait pour les utilisateurs individuels et les débutants',
      price: {
        monthly: 29,
        annually: 24,
      },
      features: [
        { name: 'Jusqu’à 1 000 transactions/mois', included: true },
        { name: 'Analyses de base', included: true },
        { name: 'Support par e-mail', included: true },
        { name: 'Personnalisation de l’interface', included: false },
        { name: 'Méthodes de paiement multiples', included: false },
        { name: 'Analyses avancées', included: false },
        { name: 'Gestionnaire de compte dédié', included: false },
      ],
      cta: 'Commencer avec Débutant',
    },
    {
      name: 'Professionnel',
      description: 'Pour les utilisateurs réguliers avec plus de besoins',
      price: {
        monthly: 79,
        annually: 69,
      },
      features: [
        { name: 'Jusqu’à 10 000 transactions/mois', included: true },
        { name: 'Analyses de base', included: true },
        { name: 'Support prioritaire par e-mail et chat', included: true },
        { name: 'Personnalisation de l’interface', included: true },
        { name: 'Méthodes de paiement multiples', included: true },
        { name: 'Analyses avancées', included: false },
        { name: 'Gestionnaire de compte dédié', included: false },
      ],
      cta: 'Choisir Professionnel',
      highlighted: true,
    },
    {
      name: 'Premium',
      description: 'Pour les utilisateurs avancés avec des besoins complexes',
      price: {
        monthly: 199,
        annually: 169,
      },
      features: [
        { name: 'Transactions illimitées', included: true },
        { name: 'Analyses de base', included: true },
        { name: 'Support 24/7 par téléphone, e-mail et chat', included: true },
        { name: 'Personnalisation de l’interface', included: true },
        { name: 'Méthodes de paiement multiples', included: true },
        { name: 'Analyses avancées', included: true },
        { name: 'Gestionnaire de compte dédié', included: true },
      ],
      cta: 'Contacter le support',
    },
  ];

  return (
    <div className="bg-white py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Tarification simple et transparente
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-gray-500">
            Choisissez l’abonnement qui vous convient le mieux. Tous les forfaits incluent un essai gratuit de 14 jours.
          </p>
        </div>

        {/* Billing frequency toggle */}
        <div className="mt-12 flex justify-center">
          <div className="relative flex rounded-lg bg-gray-100 p-1">
            <button
              type="button"
              className={`relative w-32 rounded-md py-2 text-sm font-medium ${frequency === 'monthly'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
                }`}
              onClick={() => setFrequency('monthly')}
            >
              Mensuel
            </button>
            <button
              type="button"
              className={`relative ml-0.5 w-32 rounded-md py-2 text-sm font-medium ${frequency === 'annually'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
                }`}
            // onClick={() => setFrequency('annually')}
            >
              Annuel
              <span className="absolute -right-2 -top-2 rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-600">
                Réduire de 15%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing plans */}
        <div className="mt-12 space-y-4 sm:mt-16 sm:grid sm:grid-cols-3 sm:gap-6 sm:space-y-0 xl:mx-auto xl:max-w-6xl">
          {plans.map((plan) => (
            <div key={plan.name} className="flex flex-col">
              <Card highlighted={plan.highlighted} className="flex flex-1 flex-col">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
                  <p className="mt-2 text-gray-500">{plan.description}</p>
                  <p className="mt-8">
                    <span className="text-4xl font-bold tracking-tight text-gray-900">
                      {frequency === 'monthly' ? plan.price.monthly : plan.price.annually} MAD
                    </span>
                    <span className="text-base font-medium text-gray-500">/mois</span>
                  </p>
                  {frequency === 'annually' && (
                    <p className="mt-1 text-sm text-green-600">
                      ({plan.price.annually * 12} MAD/an)
                    </p>
                  )}
                  <ul className="mt-8 space-y-4">
                    {plan.features.map((feature) => (
                      <li key={feature.name} className="flex items-start">
                        <div className="flex-shrink-0">
                          {feature.included ? (
                            <svg
                              className="h-5 w-5 text-green-500"
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                          ) : (
                            <svg
                              className="h-5 w-5 text-gray-400"
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                clipRule="evenodd"
                              />
                            </svg>
                          )}
                        </div>
                        <p
                          className={`ml-3 text-sm ${feature.included ? 'text-gray-700' : 'text-gray-400'
                            }`}
                        >
                          {feature.name}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8">
                  <Button
                    href={plan.name === 'Enterprise' ? '/contact' : '/register'}
                    variant={plan.highlighted ? 'primary' : 'outline'}
                    className="w-full justify-center"
                  >
                    {plan.cta}
                  </Button>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
