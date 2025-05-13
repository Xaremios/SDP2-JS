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
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';

const getFormSchema = (t: TFunction) =>
  z.object({
    name: z.string({
      required_error: t('errors.required'),
    }).min(2, {
      message: t('errors.usernameMinLength', { min: 2 }),
    }),
    responsible_id: z.number({
      required_error: t('errors.responsibleRequired'),
    }),
    street: z.string({
      required_error: t('errors.required'),
    }),
    streetnumber: z.coerce.number({
      required_error: t('errors.required'),
    }),
    box: z.string().optional(),
    zipcode: z.coerce.number({
      required_error: t('errors.required'),
    }),
    city: z.string({
      required_error: t('errors.required'),
    }),
    country: z.string({
      required_error: t('errors.required'),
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
  const { t } = useTranslation();

  const navigate = useNavigate();

  const { user } = useContext(UserContext);

  const {
    data: responsibles = [],
  } = useSWR<User[]>('users?role=responsible', getAll);

  const formSchema = getFormSchema(t);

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
      <div className="bg-white p-6 rounded-lg shadow-md lg:w-[70%]">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-left border-b-2 pb-5">Vul onderstaande gegevens in</h2>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-wrap w-full gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem className="w-full lg:w-1/3">
                  <FormLabel>{t('name')}<span className="text-red-500">*</span></FormLabel>
                  <FormControl>
                    <Input {...field} data-cy="name_input"/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            ></FormField>
            <FormField
              control={form.control}
              name="responsible_id"
              render={({ field }) => (
                <FormItem className="flex flex-col w-full lg:w-1/2">
                  <FormLabel>{t('responsible')}<span className="text-red-500">*</span></FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          role="combobox"
                          data-cy="responsible_combobox"
                          className={cn(
                            'w-full justify-between',
                            !field.value && 'text-muted-foreground',
                          )}
                        >
                          {field.value
                            ? responsibles.find(
                              (responsible) => responsible.id === field.value,
                            )?.firstname
                            : t('responsibleSelect')}
                          <ChevronsUpDown className="opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-full p-0">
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
                                data-cy="responsible_option"
                                onSelect={() => {
                                  console.log(responsible.id);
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
          </div>
          <div className="flex flex-wrap w-full gap-4 mt-4">
            <FormField
              control={form.control}
              name="street"
              render={({ field }) => (
                <FormItem className="w-full lg:w-1/3">
                  <FormLabel>{t('street')}<span className="text-red-500">*</span></FormLabel>
                  <FormControl>
                    <Input {...field} data-cy="street_input"/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            ></FormField>
            <FormField
              control={form.control}
              name="streetnumber"
              render={({ field }) => (
                <FormItem className="w-full lg:w-1/4">
                  <FormLabel>{t('nr')}<span className="text-red-500">*</span></FormLabel>
                  <FormControl>
                    <Input 
                      type="number"
                      {...field} 
                      onChange={(event) => field.onChange(+event.target.value)}
                      data-cy="streetnumber_input"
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
                <FormItem className="w-full lg:w-1/4">
                  <FormLabel>{t('box')}</FormLabel>
                  <FormControl>
                    <Input {...field} data-cy="box_input"/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            ></FormField>
          </div>
          <div className="flex flex-wrap w-full gap-4 mt-4">
            <FormField
              control={form.control}
              name="zipcode"
              render={({ field }) => (
                <FormItem className="w-full lg:w-1/5">
                  <FormLabel>{t('zipcode')}<span className="text-red-500">*</span></FormLabel>
                  <FormControl>
                    <Input 
                      type="number"
                      {...field} 
                      onChange={(event) => field.onChange(+event.target.value)}
                      data-cy="zipcode_input"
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
                <FormItem className="w-full lg:w-1/4">
                  <FormLabel>{t('city')}<span className="text-red-500">*</span></FormLabel>
                  <FormControl>
                    <Input {...field} data-cy="city_input"/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            ></FormField>
            <FormField
              control={form.control}
              name="country"
              render={({ field }) => (
                <FormItem className="w-full lg:w-1/4">
                  <FormLabel>{t('country')}<span className="text-red-500">*</span></FormLabel>
                  <FormControl>
                    <Input {...field} data-cy="country_input"/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            ></FormField>
          </div>
          <div className="flex justify-end mt-10">
            <Button 
              className="bg-transparent text-black hover:text-blue-500 hover:bg-transparent shadow-none" 
              data-cy="cancel_edit"
            >
              <Link to={'/sites'}>{t('cancel')}</Link>
            </Button>
            <Button 
              type="submit" 
              className="cursor-pointer bg-red-700 text-white hover:bg-red-800"
              data-cy="confirm_site"
            >
              {t('submit')}
            </Button>
          </div>
        </form>
      </div>
    </Form>
  );
}
