import React from 'react';
import { Search } from 'lucide-react';
import { Box, Stack } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';

export type ScheduleDay = 'all' | 'thursday' | 'friday' | 'saturday' | 'sunday';

const DAYS: readonly ScheduleDay[] = ['all', 'thursday', 'friday', 'saturday', 'sunday'];

export interface ScheduleFilterBarProps {
  activeDay: ScheduleDay;
  onDayChange: (day: ScheduleDay) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const ScheduleFilterBar = ({ activeDay, onDayChange, searchQuery, onSearchChange }: ScheduleFilterBarProps) => {
  return (
    <Box
      display="flex"
      wrap
      align="center"
      justify="between"
      gap={3}
      paddingX={4}
      paddingY={3}
      border="b"
      borderColor="line"
      surface="surface"
      shrink={0}
    >
      {/* Day Tabs */}
      <Stack direction="row" align="center" gap={1.5}>
        {DAYS.map((day) => (
          <Box
            as="button"
            key={day}
            type="button"
            onClick={() => onDayChange(day)}
            paddingX={3}
            paddingY={1.5}
            radius="lg"
            className={`text-xs font-medium capitalize transition-colors cursor-pointer ${
              activeDay === day
                ? 'bg-accent text-bg font-bold'
                : 'bg-surface-alt text-dim hover:text-main border border-line'
            }`}
          >
            {day === 'all' ? 'All Days' : day}
          </Box>
        ))}
      </Stack>

      {/* Search Box */}
      <Box position="relative" display="flex" align="center" gap={2} width={{ base: 'full', sm: 'auto' }} className="sm:w-64">
        <Box position="absolute" left={2.5} pointerEvents="none">
          <Icon icon={Search} size="sm" color="dim" />
        </Box>
        <Box
          as="input"
          type="text"
          placeholder="Search sessions or instructors..."
          value={searchQuery}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => onSearchChange(e.target.value)}
          paddingLeft={8}
          paddingRight={3}
          paddingY={1.5}
          radius="lg"
          width="full"
          surface="alt"
          border
          borderColor="line"
          className="text-xs text-text-main placeholder:text-text-dim/60 focus:outline-none focus:border-accent"
        />
      </Box>
    </Box>
  );
};

export default ScheduleFilterBar;
