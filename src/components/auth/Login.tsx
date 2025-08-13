'use client'
import { Field, Input, Stack, Button, Card, HStack, RadioCard, Link } from '@chakra-ui/react'
import { useForm } from '@tanstack/react-form'
import type { AnyFieldApi } from '@tanstack/react-form'
import { PasswordInput } from '@/components/ui/password-input'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '@/lib/Auth'
import React, { useEffect, useRef, useState } from 'react'
import { useLocale } from 'next-intl'
import { Role } from '@/constant/auth'
import { toaster } from '@/components/ui/toaster'

const items = [
  { value: Role.Student, title: 'Student', description: 'Login as a Student' },
  { value: Role.Coach, title: 'Coach', description: 'Login as a Coach' },
]

function FieldInfo({ field }: { field: AnyFieldApi }) {
  return (
    <>
      {field.state.meta.isTouched && !field.state.meta.isValid ? (
        <em color="red.500">{field.state.meta.errors.join(',')}</em>
      ) : null}
      {field.state.meta.isValidating ? 'Validating...' : null}
    </>
  )
}

export default function Login() {
  const [selected, setSelected] = useState(Role.Student)
  const locale = useLocale()
  const searchParams = useSearchParams()
  const redirect = useRef(searchParams.get('redirect'))
  const { loginStudent, loginCoach } = useAuth()
  const router = useRouter()

  const form = useForm({
    defaultValues: {
      username: '',
      password: '',
    },
    onSubmit: async ({ value }: { value: { username: string; password: string } }) => {
      // Do something with form data
      try {
        if (selected === Role.Student) {
          await loginStudent(value)
          if (redirect?.current) {
            router.push(`${redirect.current}`)
          } else {
            router.push(`/${locale}/student`)
          }
        }
        if (selected === Role.Coach) {
          await loginCoach(value)
          if (redirect?.current) {
            router.push(`${redirect.current}`)
          } else {
            router.push(`/${locale}/coach`)
          }
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err)
        toaster.error({
          title: 'Login failed',
          description: message,
          // action: {
          //   label: 'Undo',
          //   onClick: () => console.log('Undo'),
          // },
        })
      }
    },
  })

  // Set selected based on query param "role"
  useEffect(() => {
    const roleParam = searchParams.get('role')
    if (roleParam && Object.values(Role).includes(roleParam as Role)) {
      setSelected(roleParam as Role)
    }
  }, [searchParams])

  return (
    <Card.Root width="420px">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit(e)
        }}
      >
        <Card.Body gap="2">
          <Card.Title>Login as</Card.Title>
          <RadioCard.Root
            value={selected}
            onChange={(value: React.ChangeEvent<HTMLInputElement>) => {
              setSelected(value.target.value as Role)
            }}
          >
            <HStack align="stretch">
              {items.map((item) => (
                <RadioCard.Item key={item.value} value={item.value}>
                  <RadioCard.ItemHiddenInput />
                  <RadioCard.ItemControl>
                    <RadioCard.ItemContent>
                      <RadioCard.ItemText>{item.title}</RadioCard.ItemText>
                      {/* <RadioCard.ItemDescription>{item.description}</RadioCard.ItemDescription> */}
                    </RadioCard.ItemContent>
                    <RadioCard.ItemIndicator />
                  </RadioCard.ItemControl>
                </RadioCard.Item>
              ))}
            </HStack>
          </RadioCard.Root>
          <Card.Description mt="4">
            <Stack gap="4">
              <form.Field
                name="username"
                validators={{
                  onChange: ({ value }) =>
                    !value
                      ? 'A first name is required'
                      : value.length < 3
                        ? 'First name must be at least 3 characters'
                        : undefined,
                }}
              >
                {(field) => {
                  return (
                    <>
                      <Field.Root>
                        <Field.Label>User Name</Field.Label>
                        <Input
                          id={field.name}
                          name={field.name}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          type="text"
                          onChange={(e) => field.handleChange(e.target.value)}
                        />
                        <FieldInfo field={field} />
                      </Field.Root>
                    </>
                  )
                }}
              </form.Field>
              <div>
                <form.Field
                  name="password"
                  validators={{
                    onChange: ({ value }) =>
                      !value
                        ? 'A password is required'
                        : value.length < 6
                          ? 'Password must be at least 6 characters'
                          : undefined,
                  }}
                >
                  {(field) => (
                    <>
                      <Field.Root>
                        <Field.Label>Password</Field.Label>
                        <PasswordInput
                          id={field.name}
                          name={field.name}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) => field.handleChange(e.target.value)}
                        />
                        <FieldInfo field={field} />
                      </Field.Root>
                    </>
                  )}
                </form.Field>
              </div>

              <Link href={`/${locale}/register`}> Do not have an account? Register</Link>

              <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
                {([canSubmit, isSubmitting]) => (
                  <>
                    <Button type="submit" disabled={!canSubmit}>
                      {isSubmitting ? '...' : 'Submit'}
                    </Button>
                    <Button
                      type="reset"
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        form.reset()
                      }}
                      variant="subtle"
                    >
                      Reset
                    </Button>
                  </>
                )}
              </form.Subscribe>
            </Stack>
          </Card.Description>
        </Card.Body>
      </form>
    </Card.Root>
  )
}
