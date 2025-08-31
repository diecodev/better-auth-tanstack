import type { Order } from '@polar-sh/sdk/models/components/order';
import { OrderBillingReason } from '@polar-sh/sdk/models/components/orderbillingreason';
import { OrderStatus } from '@polar-sh/sdk/models/components/orderstatus';
import type { Subscription } from '@polar-sh/sdk/models/components/subscription';
import { plans } from '../constants';

const convertPlanIdToPlanName = (planId?: string) => {
  if (!planId) {
    return;
  }

  const planName = plans.find((plan) => plan.productId === planId)?.slug;

  return planName;
};

export const handleOrderCreated = (order: Order) => {
  const { status, billingReason, subscription } = order;
  if (!subscription) {
    return;
  }

  const productId = subscription.productId;
  const planName = convertPlanIdToPlanName(productId);

  if (!planName) {
    return;
  }

  if (status !== OrderStatus.Pending && status !== OrderStatus.Paid) {
    return;
  }

  const relevantReasons = new Set([
    OrderBillingReason.Purchase,
    OrderBillingReason.SubscriptionCreate,
    OrderBillingReason.SubscriptionCycle,
    OrderBillingReason.SubscriptionUpdate,
  ]);

  if (!relevantReasons.has(billingReason)) {
    return;
  }

  const currentPeriodEnd =
    billingReason === OrderBillingReason.Purchase
      ? null
      : subscription.currentPeriodEnd;

  return {
    planId: productId,
    planName,
    subscriptionStatus: status,
    currentPeriodEnd,
  };
};

export const handleSubscriptionActivated = (subscription: Subscription) => {
  const { status, productId, currentPeriodEnd } = subscription;

  if (status !== 'active') {
    return;
  }

  const planName = convertPlanIdToPlanName(productId);

  if (!planName) {
    return;
  }

  return {
    planId: productId,
    planName,
    subscriptionStatus: status,
    currentPeriodEnd: currentPeriodEnd ?? undefined, // ensure current data in db is not modified if not present
  };
};
