import type { Meta, StoryObj } from '@storybook/react';
import Test from './Test';

const meta = {
  title: 'Components/Test',
  component: Test,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: { type: 'text' },
      description: 'Content to be rendered inside the component',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes to apply to the wrapper div',
    },
  },
} satisfies Meta<typeof Test>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'This is some test content',
  },
  parameters: {
    docs: {
      description: {
        story: 'The most basic usage of the Test component as a simple wrapper with text content.',
      },
    },
  },
};

export const MultipleChildren: Story = {
  render: () => (
    <Test>
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
        Header 1
      </h1>
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
        Header 2
      </h1>
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
        Header 3
      </h1>
    </Test>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates how the Test component can wrap multiple child elements, similar to the real-world usage found in Storyboard4.',
      },
    },
  },
};

export const WithCustomStyling: Story = {
  args: {
    children: 'Styled content',
    className: 'p-4 bg-blue-100 border border-blue-300 rounded-lg',
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how the className prop can be used to apply custom styling to the wrapper div.',
      },
    },
  },
};
