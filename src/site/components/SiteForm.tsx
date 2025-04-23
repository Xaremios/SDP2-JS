import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Check, ChevronsUpDown } from 'lucide-react';
import useSWR from 'swr';
import { getAll } from '@/api';
import type { User } from '@/types/user';

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { cn, hasRole } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useNavigate } from 'react-router';
import { TriggerWithArgs } from 'swr/mutation';
import { Site } from '@/types/site';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { UserContext } from '@/contexts/Auth.context';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Username must be at least 2 characters.',
  }),
  responsible_id: z.number({
    required_error: 'Please select a responsible',
  }),
  street: z.string({
    required_error: 'Required field',
  }),
  streetnumber: z.number({
    required_error: 'Required field',
  }),
  box: z.string().optional(),
  zipcode: z.number({
    required_error: 'Required field',
  }),
  city: z.string({
    required_error: 'Required field',
  }),
  country: z.string({
    required_error: 'Required field',
  }),
});

const EMPTY_SITE = {
  id: undefined,
  active: true,
  name: undefined,
  box: undefined,
  city: undefined,
  country: undefined,
  street: undefined,
  streetnumber: undefined,
  zipcode: undefined,
  responsible: undefined,
};

type propsType = {
  site: typeof EMPTY_SITE | Site | undefined,
  saveSite: TriggerWithArgs<void, unknown, 'sites', { id: number | undefined }>,
};

export default function SiteForm({ site = EMPTY_SITE, saveSite }: propsType) {
  const navigate = useNavigate();

  const { user } = useContext(UserContext);

  const {
    data: responsibles = [],
  } = useSWR<User[]>('users?role=responsible', getAll);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: site.name,
      city: site.city,
      responsible_id: site.responsible?.id,
      street: site.street,
      zipcode: site.zipcode,
      box: site.box ?? undefined,
      streetnumber: site.streetnumber,
      country: site.country,
    },
  });

  if (hasRole(user, 'RESPONSIBLE')) {
    form.setValue('responsible_id', user?.id ?? 0);
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    await saveSite({
      id: site?.id,
      ...values,
    }, {
      throwOnError: false,
      onSuccess: () => navigate('/sites'),
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>%%Name*</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        ></FormField>
        <FormField
          control={form.control}
          name="responsible_id"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>%%Responsible*</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      role="combobox"
                      className={cn(
                        'w-[200px] justify-between',
                        !field.value && 'text-muted-foreground',
                      )}
                    >
                      {field.value
                        ? responsibles.find(
                          (responsible) => responsible.id === field.value,
                        )?.firstname + ' ' + responsibles.find(
                          (responsible) => responsible.id === field.value,
                        )?.lastname
                        : 'Select responsible'}
                      <ChevronsUpDown className="opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-[200px] p-0">
                  <Command>
                    <CommandInput
                      placeholder="Search User..."
                      className="h-9"
                    />
                    <CommandList>
                      <CommandEmpty>No User found.</CommandEmpty>
                      <CommandGroup>
                        {responsibles.map((responsible) => (
                          <CommandItem
                            value={responsible.firstname + ' ' + responsible.lastname}
                            key={responsible.id}
                            onSelect={() => {
                              form.setValue('responsible_id', responsible.id);
                            }}
                          >
                            {responsible.firstname + ' ' + responsible.lastname}
                            <Check
                              className={cn(
                                'ml-auto',
                                responsible.id === field.value
                                  ? 'opacity-100'
                                  : 'opacity-0',
                              )}
                            />
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )} />
        <FormField
          control={form.control}
          name="street"
          render={({ field }) => (
            <FormItem>
              <FormLabel>%%Street*</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        ></FormField>
        <FormField
          control={form.control}
          name="streetnumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>%%Nr*</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  onChange={(event) => field.onChange(+event.target.value)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        ></FormField>
        <FormField
          control={form.control}
          name="box"
          render={({ field }) => (
            <FormItem>
              <FormLabel>%%Box</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        ></FormField>
        <FormField
          control={form.control}
          name="zipcode"
          render={({ field }) => (
            <FormItem>
              <FormLabel>%%Zipcode*</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  onChange={(event) => field.onChange(+event.target.value)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        ></FormField>
        <FormField
          control={form.control}
          name="city"
          render={({ field }) => (
            <FormItem>
              <FormLabel>%%City*</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        ></FormField>
        <FormField
          control={form.control}
          name="country"
          render={({ field }) => (
            <FormItem>
              <FormLabel>%%Country*</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        ></FormField>
        <Button>
          <Link to={'/sites'}>Cancel</Link>
        </Button>
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
}
