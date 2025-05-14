import {z} from 'zod';
import {zodResolver} from '@hookform/resolvers/zod';
import {useForm} from 'react-hook-form';
import { Button } from '@/components/ui/button.tsx';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form.tsx';
import { Input } from '@/components/ui/input.tsx';
import {PasswordInput} from '@/login/components/PasswordInput.tsx';
import {useNavigate} from 'react-router';
import {useAuth} from '@/contexts/auth.ts';
import { useTranslation } from 'react-i18next';
import { useMemo } from 'react';

function useFormSchema() {
  const { t } = useTranslation();

  return useMemo(() => z.object({
    email: z.string().email({message: t('invalidEmailAddress')}),
    password: z.string().min(1, { message: t('invalidPassword') }),
  }), [t]);
}

export function SignInForm() {
  const { t } = useTranslation();

  const formSchema = useFormSchema();

  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const loggedIn = await login(values.email, values.password);

    if (loggedIn) {
      navigate('/dashboard', { replace: true }); // Use replace: true to prevent going back to login page
    } else {
      // Error state is handled by the context error state and displayed below
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-700 font-medium">{t('email')}</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  data-cy='email_input'
                  className={'h-11'}
                />
              </FormControl>
              <FormMessage className="text-xs text-red-600" data-cy="email_error"/>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-700 font-medium">{t('password')}</FormLabel>
              <FormControl>
                <PasswordInput
                  autoComplete="current-password"
                  {...field}
                  data-cy='password_input'
                />
              </FormControl>
              <FormMessage className="text-xs text-red-600" data-cy="password_error"/>
            </FormItem>
          )}
        />

        {error && (
          <div className="text-red-600 text-sm text-center pt-2"
            data-cy='label_input_error'>
            {t('incorrectEmailAndPasswordCombination')}.<br/>
            {t('pleaseTryAgain')}
          </div>
        )}

        <Button
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold p-6 rounded-full cursor-pointer
          text-lg"
          type="submit"
          disabled={loading}
          data-cy='submit_btn'>
          {loading ? t('loggingIn') + '...' : t('logIn')}
        </Button>
      </form>
    </Form>
  );
}
