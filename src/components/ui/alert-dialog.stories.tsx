import type { Meta, StoryObj } from '@storybook/react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './alert-dialog';
import { Button } from './button';

const meta = {
  title: 'Components/AlertDialog',
  component: AlertDialog,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof AlertDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DestructiveAction: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Cancel Booking</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Cancel Booking</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to cancel your booking for Villa Serenity? This action cannot be
            undone and you may lose your deposit.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep Booking</AlertDialogCancel>
          <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
            Yes, Cancel Booking
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Alert dialog for destructive actions like canceling a booking or deleting a property listing. The action button uses destructive styling to clearly indicate the severity of the action.',
      },
    },
  },
};

export const StandardConfirmation: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button>Book Now</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Booking</AlertDialogTitle>
          <AlertDialogDescription>
            You're about to book Ocean View Cottage for 3 nights from March 15-18, 2024. The total
            cost will be $450.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Review Details</AlertDialogCancel>
          <AlertDialogAction>Confirm Booking</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Standard confirmation pattern for positive actions that require user verification before proceeding. Perfect for booking confirmations and general user actions.',
      },
    },
  },
};

export const WarningAlert: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">View Policy</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Booking Policy Notice</AlertDialogTitle>
          <AlertDialogDescription>
            This property has a strict 48-hour cancellation policy. Cancellations made less than 48
            hours before check-in will result in a full charge.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Review Policy</AlertDialogCancel>
          <AlertDialogAction>I Understand</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Warning dialog for actions that require user attention but aren't destructive. Used to inform users about important policies, restrictions, or consequences before they proceed.',
      },
    },
  },
};

export const CustomAirbnbEditorial: Story = {
  render: () => (
    <div className="bg-[#FAF8F5] p-8 rounded-lg">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            className="bg-[#D4A574] hover:bg-[#D4A574]/90 text-white"
            style={{ fontFamily: 'Manrope, sans-serif' }}
          >
            Book Luxe Property
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent className="bg-[#FAF8F5] border-2 border-[#D4A574]">
          <AlertDialogHeader>
            <AlertDialogTitle
              className="text-[#2B2B2B] text-2xl"
              style={{ fontFamily: 'Fraunces, serif' }}
            >
              Exclusive Property Access
            </AlertDialogTitle>
            <AlertDialogDescription
              className="text-[#2B2B2B]/70"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              You're about to book a Luxe property with exclusive amenities. A concierge will
              contact you within 24 hours to arrange your stay details.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              className="border-[#2B2B2B]/20"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              Learn More
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-[#D4A574] hover:bg-[#D4A574]/90 text-white"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              Book Luxe Stay
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Premium styling variant using Airbnb's editorial theme with cream backgrounds (#FAF8F5), warm gold accents (#D4A574), and sophisticated typography. Perfect for high-end property bookings and exclusive experiences.',
      },
    },
  },
};
