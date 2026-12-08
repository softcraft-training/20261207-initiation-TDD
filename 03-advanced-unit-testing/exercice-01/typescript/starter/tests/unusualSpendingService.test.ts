import {EmailSender, PaymentRepository} from "../src/contracts";
import {UnusualSpendingService} from "../src/unusualSpendingService";
import {Category, Payment, YearMonth} from "../src/models";

const currentMonth = new YearMonth(2026, 12);

function buildPaymentRepositoryStub(paymentsCurrentMonth: Payment[], paymentsLastMonth: Payment[]) {
    return jest.mocked<PaymentRepository>({
        fetchPayments:
            (userId, yearMonth: YearMonth) => {
                if (yearMonth.equals(currentMonth)) {
                    return paymentsCurrentMonth
                } else {
                    return paymentsLastMonth
                }
            }
    })
}

describe('unusualSpendingService', () => {
    test('no email is sent', () => {
        // Arrange
        const paymentRepositoryDummy = jest.mocked<PaymentRepository>(
            {fetchPayments: jest.fn().mockReturnValue([])}
        );
        const emailSenderDummy = jest.mocked<EmailSender>(
            {sendEmail: jest.fn()} as EmailSender
        );

        const unusualSendService = new UnusualSpendingService(paymentRepositoryDummy, emailSenderDummy);

        // Act
        unusualSendService.notify('userId', currentMonth);

        // Assert
        expect(emailSenderDummy.sendEmail).not.toHaveBeenCalled()
    })

    test.each([
        {
            currentPayment: [{price: 200, description: 'mois courant', category: Category.Entertainment}],
            lastPayment: [{price: 100, description: 'mois predecedent', category: Category.Entertainment}],
            expectEmail: {
                subject: 'Dépenses inhabituelles de 200 $ détectées !',
                body: 'Bonjour cher client !\n' +
                    '\n' +
                    'Nous avons détecté des dépenses inhabituellement élevées sur votre carte dans ces catégories :\n' +
                    '\n' +
                    '* Vous avez dépensé 200 $ en divertissement\n' +
                    '\n' +
                    'Cordialement,\n' +
                    '\n' +
                    'La Compagnie de Carte de Crédit'
            }
        },
        {
            currentPayment: [{price: 250, description: 'mois courant', category: Category.Travel}],
            lastPayment: [{price: 100, description: 'mois predecedent', category: Category.Travel}],
            expectEmail: {
                subject: 'Dépenses inhabituelles de 250 $ détectées !',
                body: 'Bonjour cher client !\n' +
                    '\n' +
                    'Nous avons détecté des dépenses inhabituellement élevées sur votre carte dans ces catégories :\n' +
                    '\n' +
                    '* Vous avez dépensé 250 $ en voyages\n' +
                    '\n' +
                    'Cordialement,\n' +
                    '\n' +
                    'La Compagnie de Carte de Crédit'
            }
        },
    ])('categorie A trop elevé et envoyer un email', ({currentPayment, lastPayment, expectEmail}) => {
            //Arrange

            const paymentRepositoryStub = jest.mocked<PaymentRepository>(
                {
                    fetchPayments:
                        (userId, yearMonth: YearMonth) => {
                            if (yearMonth.equals(currentMonth)) {
                                return currentPayment
                            } else {
                                return lastPayment
                            }
                        }
                })
            const emailSenderMock = jest.mocked<EmailSender>(
                {sendEmail: jest.fn(),} as EmailSender
            );

            const unusualSendService = new UnusualSpendingService(paymentRepositoryStub, emailSenderMock);

            // Act
            unusualSendService.notify('userId', currentMonth);

            //Assert
            expect(emailSenderMock.sendEmail).toHaveBeenCalledWith('userId', expectEmail);

        }
    )

    test.each([
        {
            caseName: "une hausse de moins de 50 %",
            currentPayment: [{price: 140, description: 'mois courant', category: Category.Entertainment}],
            lastPayment: [{price: 100, description: 'mois precedent', category: Category.Entertainment}]
        },
        {
            caseName: "une catégorie sans dépense le mois précédent",
            currentPayment: [{price: 140, description: 'mois courant', category: Category.Entertainment}],
            lastPayment: []
        }
    ]
    )('$caseName - une hausse minime n\'envoie pas d\'email', ({currentPayment, lastPayment}) => {
        //Arrange
        const paymentRepositoryStub = jest.mocked<PaymentRepository>(
            {
                fetchPayments:
                    (userId, yearMonth: YearMonth) => {
                        if (yearMonth.equals(currentMonth)) {
                            return currentPayment
                        } else {
                            return lastPayment
                        }
                    }
            })
        const emailSenderSpy = jest.mocked<EmailSender>(
            {sendEmail: jest.fn(),} as EmailSender
        );

        const unusualSendService = new UnusualSpendingService(paymentRepositoryStub, emailSenderSpy);

        // Act
        unusualSendService.notify('userId', currentMonth);

        //Assert
        expect(emailSenderSpy.sendEmail).not.toHaveBeenCalled();
    })

    test.each([
        {
            currentPayment: [{price: 150, description: 'mois courant', category: Category.Entertainment}],
            lastPayment: [{price: 100, description: 'mois precedent', category: Category.Entertainment}],
            expectEmail: {
                subject: 'Dépenses inhabituelles de 150 $ détectées !',
                body: 'Bonjour cher client !\n' +
                    '\n' +
                    'Nous avons détecté des dépenses inhabituellement élevées sur votre carte dans ces catégories :\n' +
                    '\n' +
                    '* Vous avez dépensé 150 $ en divertissement\n' +
                    '\n' +
                    'Cordialement,\n' +
                    '\n' +
                    'La Compagnie de Carte de Crédit'
            }
        },
        {
            currentPayment: [
                {price: 50, description: 'mois courant', category: Category.Entertainment},
                {price: 100, description: 'mois courant', category: Category.Entertainment}
            ],
            lastPayment: [
                {price: 60, description: 'mois precedent', category: Category.Entertainment},
                {price: 40, description: 'mois precedent', category: Category.Entertainment}],
            expectEmail: {
                subject: 'Dépenses inhabituelles de 150 $ détectées !',
                body: 'Bonjour cher client !\n' +
                    '\n' +
                    'Nous avons détecté des dépenses inhabituellement élevées sur votre carte dans ces catégories :\n' +
                    '\n' +
                    '* Vous avez dépensé 150 $ en divertissement\n' +
                    '\n' +
                    'Cordialement,\n' +
                    '\n' +
                    'La Compagnie de Carte de Crédit'
            }
        }
    ])('une hausse d\'exactement 50 % envoie un email', ({currentPayment, lastPayment, expectEmail}) => {
        //ARRANGE
        const paymentRepositoryStub = buildPaymentRepositoryStub(currentPayment, lastPayment)
        const emailSenderMock = jest.mocked<EmailSender>({sendEmail: jest.fn()});

        const unusualSendService = new UnusualSpendingService(paymentRepositoryStub, emailSenderMock);

        //ACT
        unusualSendService.notify('userId', currentMonth);

        //Assert
        expect(emailSenderMock.sendEmail).toHaveBeenCalledWith('userId', expectEmail);

    })
})
