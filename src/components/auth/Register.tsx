'use client'
import {
  Field,
  Input,
  Stack,
  Button,
  Card,
  HStack,
  RadioCard,
  InputGroup,
  Link,
} from '@chakra-ui/react'
import { useForm } from '@tanstack/react-form'
import type { AnyFieldApi } from '@tanstack/react-form'
import { PasswordInput } from '@/components/ui/password-input'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '@/lib/Auth'
import React, { useRef, useState } from 'react'
import { useLocale } from 'next-intl'
import { Role } from '@/constant/auth'
import { toaster } from '@/components/ui/toaster'
import { withMask } from 'use-mask-input'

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
  const { createStudent, createCoach } = useAuth()
  const router = useRouter()

  const form = useForm({
    defaultValues: {
      name: '',
      username: '',
      password: '',
      confirmPassword: '',
      phone: '',
    },
    onSubmit: async ({
      value,
    }: {
      value: { username: string; password: string; phone: string; name: string }
    }) => {
      // Do something with form data
      const payload = {
        name: value.name,
        username: value.username,
        phone: value.phone.replace(/\D/g, ''),
        password: value.password,
      }
      try {
        if (selected === Role.Student) {
          await createStudent(payload)
          toaster.success({
            title: 'Success',
            description: `${value.name} congrats, you have successfully registered as a student`,
          })
        }
        if (selected === Role.Coach) {
          await createCoach(payload)
          toaster.success({
            title: 'Success',
            description: `${value.name} congrats, you have successfully registered as a coach`,
          })
        }
        if (redirect?.current) {
          router.push(`${redirect.current}`)
        } else {
          router.push(`/${locale}/dashboard`)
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
          <Card.Title>Register as</Card.Title>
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
                name="name"
                validators={{
                  onChange: ({ value }) =>
                    !value
                      ? 'A full name is required'
                      : value.length < 4
                        ? 'Full name must be at least 4 characters'
                        : undefined,
                }}
              >
                {(field) => {
                  return (
                    <>
                      <Field.Root>
                        <Field.Label>Full Name</Field.Label>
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
              <form.Field
                name="username"
                validators={{
                  onChange: ({ value }) =>
                    !value
                      ? 'A Login Id / Email is required'
                      : value.length < 4
                        ? 'Login Id / Email must be at least 4 characters'
                        : undefined,
                }}
              >
                {(field) => {
                  return (
                    <>
                      <Field.Root>
                        <Field.Label>
                          Login ID / Email
                          <Field.HelperText>
                            (Do not give space between characters.)
                          </Field.HelperText>
                        </Field.Label>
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
              <form.Field
                name="phone"
                validators={{
                  onChange: ({ value }) =>
                    !value
                      ? 'A phone number is required'
                      : value.length < 11
                        ? 'Phone number must be at least 11 characters'
                        : undefined,
                }}
              >
                {(field) => {
                  return (
                    <>
                      <Field.Root>
                        <Field.Label>Phone Number</Field.Label>
                        <InputGroup startAddon="+88" >
                          <Input
                            id={field.name}
                            name={field.name}
                            value={field.state.value}
                            onBlur={field.handleBlur}
                            type="text"
                            onChange={(e) => field.handleChange(e.target.value)}
                            placeholder="(999) 99999999"
                            ref={withMask('(999) 99999999')}
                          />
                        </InputGroup>
                        <FieldInfo field={field} />
                      </Field.Root>
                    </>
                  )
                }}
              </form.Field>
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

              <form.Field
                name="confirmPassword"
                validators={{
                  onChange: ({ value, fieldApi }) => {
                    const passwordValue = fieldApi.form.getFieldValue('password')
                    if (!value) return 'Please confirm your password'
                    if (value !== passwordValue) return 'Passwords do not match'
                    return undefined
                  },
                }}
              >
                {(field) => (
                  <>
                    <Field.Root>
                      <Field.Label>Confirm Password</Field.Label>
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

              <Link href={`/${locale}/login`}> Already have an account? Login</Link>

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
