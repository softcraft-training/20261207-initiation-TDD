import {EmailSender, PaymentRepository} from "./contracts";
import {Category, Email, Payment, YearMonth} from "./models";

type UnusualExpense = { category: Category, amount: number}

export class UnusualSpendingService {
    constructor(
        private readonly paymentRepository: PaymentRepository,
        private readonly emailSender: EmailSender,
    ) {}

    notify(userId: string, currentMonth: YearMonth): void {
        const paymentsForCurrentMonth = this.paymentRepository.fetchPayments(userId, currentMonth);
        const paymentsForLastMonth = this.paymentRepository.fetchPayments(userId, currentMonth.previous());

        if (paymentsForLastMonth.length === 0 || paymentsForLastMonth.length === 0) return;

        const paymentsGroupByCategoryForCurrentMonth = this.groupByCategory(paymentsForCurrentMonth)
        const paymentsGroupByCategoryForLastMonth = this.groupByCategory(paymentsForLastMonth)

        const unusualExpenses: UnusualExpense[] = []

        for (const [category, amountForCurrentMonther] of paymentsGroupByCategoryForCurrentMonth) {

            const amountForLastMonth = paymentsGroupByCategoryForLastMonth.get(category)

            if(amountForLastMonth && amountForCurrentMonther >= amountForLastMonth + amountForLastMonth/2) {
                unusualExpenses.push({ category, amount: amountForCurrentMonther })
            }
        }

        if (unusualExpenses.length > 0) {
            this.emailSender.sendEmail(userId, this.constructEmail(unusualExpenses));
        }
    }

    groupByCategory(payments: Payment[]): Map<Category, number> {
        const paymentsByCategory: Map<Category, number> = new Map<Category, number>()

        const sumPrice = () => (sum: number, p: Payment) => sum + p.price;

        [
            Category.Entertainment,
            Category.Restaurants,
            Category.Golf,
            Category.Groceries,
            Category.Travel,
        ].forEach(category =>
            paymentsByCategory.set(category, payments.filter(p => p.category === category).reduce(sumPrice(), 0))
        )

        return paymentsByCategory;
    }

    constructEmail(unusualExpenses: UnusualExpense[]): Email {
        const subjet = `Dépenses inhabituelles de ${unusualExpenses.reduce((sum, payment) => sum + payment.amount, 0)} $ détectées !`;
        const body = [
            'Bonjour cher client !',
            'Nous avons détecté des dépenses inhabituellement élevées sur votre carte dans ces catégories :',
            ...(unusualExpenses.map(payment => `* Vous avez dépensé ${payment.amount} $ en ${payment.category}`)),
            'Cordialement,',
            'La Compagnie de Carte de Crédit'
        ].join(`\n\n`);
        return {'subject': subjet, 'body': body};
    }

}
