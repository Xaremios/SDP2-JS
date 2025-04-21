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

const formSchema = z.object({
    email: z.string().email({message: '%%Invalid email address'}),
    password: z.string().min(1, { message: '%%Password cannot be empty' }),
});

export function SignInForm() {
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
      navigate('/', { replace: true }); // Use replace: true to prevent going back to login page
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
                            <FormLabel className="text-gray-700 font-medium">%%Email</FormLabel>
                            <FormControl>
                                <Input
                                    {...field}
                                    data-cy='email_input'
                                    className={"h-11"}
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
                            <FormLabel className="text-gray-700 font-medium">%%Password</FormLabel>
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
                        %%Incorrect email and password combination.<br/>
                        %%Please try again
                    </div>
                )}

                <Button
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold p-6 rounded-full cursor-pointer text-lg"
                    type="submit"
                    disabled={loading}
                    data-cy='submit_btn'>
                    {loading ? '%%Logging in...' : '%%Log in'}
                </Button>
            </form>
        </Form>
    );
}