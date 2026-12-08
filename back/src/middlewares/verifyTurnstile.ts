export async function verifyTurnstileToken(token: string, ip?: string): Promise<boolean> {
   if(!token){
      return false
   }

   const secretKey = process.env.TURNSTILE_SECRET_KEY

   if(!secretKey) {
    throw new  Error('TURNSTILE_SECRET_KEY não configurada no ambiente')
   }

   const formData = new URLSearchParams()
   formData.append('secret', secretKey)
   formData.append('response', token)


   if(ip) {
    formData.append('remoteip', ip)
   }

   const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: {
         'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData.toString()
   })

   // const data = (await response.json()) as { success: boolean }
   // return data.success

   const data = (await response.json()) as {
   success: boolean
   'error-codes'?: string[]
   }

   console.log('Cloudflare Turnstile siteverify:', data)

   return data.success


}