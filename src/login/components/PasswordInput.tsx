import * as React from 'react';
import { EyeIcon, EyeOffIcon } from 'lucide-react';

import { Button } from '@/components/ui/button.tsx';
import { Input, type InputProps } from '@/components/ui/input.tsx';

/**
 * https://gist.github.com/mjbalcueva/b21f39a8787e558d4c536bf68e267398
 */
const PasswordInput = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const disabled = props.value === '' || props.value === undefined || props.disabled;

    return (
        <div className="relative">
            <Input
                type={showPassword ? 'text' : 'password'}
                className={"h-11"}
                ref={ref}
                {...props}
            />
            <Button
                type="button"
                variant="ghost"
                size="sm"
                className={"absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent flex items-center text-gray-600 hover:text-gray-800 text-sm focus-visible:ring-0 focus-visible:ring-offset-0 cursor-pointer"}
                onClick={() => setShowPassword((prev) => !prev)}
                disabled={disabled}
            >
                {showPassword && !disabled ? (
                    <EyeOffIcon className={`h-4 w-4 mr-1 text-gray-500 ${disabled && "hidden"}`} aria-hidden="true" />
                ) : (
                    <EyeIcon className={`h-4 w-4 mr-1 text-gray-500 ${disabled && "hidden"}`} aria-hidden="true" />
                )}
                <span className={disabled ? 'hidden' : ''}>{showPassword ? '%%Hide' : '%%Show'}</span>
            </Button>
        </div>
    );
});
PasswordInput.displayName = 'PasswordInput';

export { PasswordInput };