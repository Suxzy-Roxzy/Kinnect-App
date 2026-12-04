"use client"

import React from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { cn } from '@/lib/utils'
import { CalendarHeartIcon, CalendarIcon } from 'lucide-react'
import { format } from 'date-fns/format'
import { Calendar } from '../ui/calendar'

export const DatePicker = ({value, onChange, disabled} : {value?: Date, onChange: (date: Date | undefined) => void, disabled?: boolean}) => {


  return (
    <Popover>
        <PopoverTrigger asChild>
            <Button
            variant="outline"
            disabled={disabled}
            className={cn( "w-full justify-start text-left font-normal h-10", !value && "text-muted-foreground") }
            >
                <CalendarIcon className='mr-2 h-4 w-4'/>
                {value ? format(value, "PPP") : <span>Pick a date</span>}
            </Button>
        </PopoverTrigger>
        <PopoverContent className='w-auto p-0' align='start'>
            <Calendar
            mode='single'
            selected={value}
            onSelect={onChange}
            />
        </PopoverContent>
    </Popover>
    
  )
}
