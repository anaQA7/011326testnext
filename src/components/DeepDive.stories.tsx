import type { Meta, StoryObj } from '@storybook/react';
import DeepDive from './DeepDive';
import { Home, Star, MapPin, Heart } from 'lucide-react';

const meta = {
  title: 'Components/DeepDive',
  component: DeepDive,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'The main heading for the deep dive section',
    },
    description: {
      control: { type: 'text' },
      description: 'Optional description text below the title',
    },
    variant: {
      control: { type: 'radio' },
      options: ['default', 'editorial', 'minimal'],
      description: 'Visual style variant of the component',
    },
    icon: {
      control: { type: 'select' },
      options: ['Home', 'Star', 'MapPin', 'Heart', 'None'],
      mapping: {
        Home: Home,
        Star: Star,
        MapPin: MapPin,
        Heart: Heart,
        None: null,
      },
      description: 'Lucide icon to display next to the title',
    },
  },
  decorators: [
    (Story) => (
      <div className="bg-[#FAF8F5] p-8 min-h-screen">
        <div className="max-w-2xl">
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof DeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Property Highlights',
    description: 'Discover the unique features that make this property special',
    icon: Home,
    variant: 'default',
    children: (
      <ul className="space-y-2">
        <li>• Stunning ocean views from every room</li>
        <li>• Private infinity pool overlooking the coastline</li>
        <li>• Modern chef's kitchen with premium appliances</li>
        <li>• 5-minute walk to pristine beach</li>
      </ul>
    ),
  },
  parameters: {
    docs: {
      description: {
        story: 'The default variant provides a clean, professional appearance suitable for showcasing key property features and amenities.',
      },
    },
  },
};

export const Editorial: Story = {
  args: {
    title: 'Guest Reviews',
    description: 'What travelers are saying about their experience',
    icon: Star,
    variant: 'editorial',
    children: (
      <div className="space-y-4">
        <p className="italic">
          "An absolutely breathtaking property. The attention to detail and stunning
          location made our stay unforgettable."
        </p>
        <p className="text-[#D4A574] font-medium">— Sarah M., March 2024</p>
      </div>
    ),
  },
  parameters: {
    docs: {
      description: {
        story: 'The editorial variant uses a warmer color palette to create an inviting, testimonial-friendly appearance that builds trust and credibility.',
      },
    },
  },
};

export const Minimal: Story = {
  args: {
    title: 'Location Benefits',
    icon: MapPin,
    variant: 'minimal',
    children: (
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="font-semibold mb-1">Downtown</p>
          <p className="text-sm text-[#2B2B2B]/60">15 minutes</p>
        </div>
        <div>
          <p className="font-semibold mb-1">Airport</p>
          <p className="text-sm text-[#2B2B2B]/60">25 minutes</p>
        </div>
        <div>
          <p className="font-semibold mb-1">Beach</p>
          <p className="text-sm text-[#2B2B2B]/60">5 minutes walk</p>
        </div>
        <div>
          <p className="font-semibold mb-1">Restaurants</p>
          <p className="text-sm text-[#2B2B2B]/60">2 minutes walk</p>
        </div>
      </div>
    ),
  },
  argTypes: {
    description: {
      table: { disable: true },
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'The minimal variant removes visual clutter to focus attention on essential information like location details and quick facts.',
      },
    },
  },
};

export const CustomStyling: Story = {
  args: {
    title: 'Why Book This Property',
    icon: Heart,
    variant: 'default',
    className: 'bg-gradient-to-br from-[#FAF8F5] to-[#E8E3DB]',
    children: (
      <div className="space-y-3">
        <p>
          Experience luxury coastal living at its finest. This stunning property combines
          modern amenities with natural beauty.
        </p>
        <div className="flex gap-3 mt-4 flex-wrap">
          <div className="px-4 py-2 bg-[#D4A574] text-white rounded-lg text-sm">
            Instant Book
          </div>
          <div className="px-4 py-2 bg-[#2B2B2B] text-white rounded-lg text-sm">
            Superhost
          </div>
          <div className="px-4 py-2 bg-white/50 text-[#2B2B2B] rounded-lg text-sm">
            Pet Friendly
          </div>
        </div>
      </div>
    ),
  },
  argTypes: {
    variant: {
      table: { disable: true },
    },
    className: {
      control: { type: 'text' },
      description: 'Custom CSS classes for styling',
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates how to customize the component with gradients and badge-style elements for marketing and booking contexts.',
      },
    },
  },
};
