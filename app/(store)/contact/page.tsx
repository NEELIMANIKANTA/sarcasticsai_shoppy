// @ts-nocheck
'use client';

import React, { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Box,
  TextField,
  Button,
  Card,
  CardContent,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Alert,
} from '@mui/material';
import { FiMail, FiPhone, FiMapPin, FiClock, FiChevronDown, FiSend, FiMessageSquare } from 'react-icons/fi';

const FAQS = [
  {
    question: 'Are your toys really sarcastic?',
    answer: 'Yes. They possess a level of wit and self-awareness that might occasionally make you question your own life choices. For example, our Philosophical Teddy Bear sighs and asks if playtime is just a temporary distraction from the inevitable ticking of the cosmic clock.'
  },
  {
    question: 'What does "Indestructible (Except Near Water)" mean?',
    answer: 'It means the remote control car is built to survive crashes into walls, down flights of stairs, and collisions with high-speed family pets. However, it does not swim. If driven into a swimming pool, puddle, or dog bowl, it will immediately pass away. RIP.'
  },
  {
    question: 'Do you accept monopoly money or toy coins?',
    answer: 'We tried, but our bank rejected them with a very unsarcastic letter. We only accept standard digital currencies (Credit, Debit, UPI) and cash on delivery. Please keep your play money for your board games.'
  },
  {
    question: 'Do you ship internationally?',
    answer: 'Currently we ship within Toytown and surrounding districts. If you live on Mars, shipping will take slightly longer and might cost a few extra rocket fuels.'
  },
  {
    question: 'Can I return a toy if my kid complains?',
    answer: 'Yes! We have a 30-day return policy. If the toy is too educational or too loud for your sanity, ship it right back to us. We will find a child who enjoys it, or a developer who needs the action figure.'
  }
];

export default function ContactPage() {
  // Form State
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
      setForm({ name: '', phone: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      {/* Page Title */}
      <Box sx={{ mb: 6, textAlign: 'center' }}>
        <Typography variant="h3" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, mb: 1.5 }}>
          Contact Sarcastic Shoppy
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 600, mx: 'auto' }}>
          Have a question about our toys, want to suggest a new joke, or need to complain about the existential Teddy Bear? Drop us a line!
        </Typography>
      </Box>

      {submitted && (
        <Alert severity="success" sx={{ mb: 4, borderRadius: 3 }}>
          Thank you! Your message was sent successfully. We will get back to you once our support team finishes their afternoon nap.
        </Alert>
      )}

      {/* Main Grid */}
      <Grid container spacing={4} sx={{ mb: 8 }}>
        {/* Contact Info & Hours */}
        <Grid item xs={12} md={5}>
          <Stack spacing={4}>
            {/* Store Information */}
            <Card sx={{ p: 4, border: '1px solid #E2E8F0', borderRadius: 4 }}>
              <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 3 }}>
                Get In Touch
              </Typography>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <FiMapPin size={22} color="#FF7A00" style={{ marginTop: 4 }} />
                  <Box>
                    <Typography sx={{ fontWeight: 700 }}>Store Location</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                      123 Funland Avenue, Suite 100<br />
                      Toytown, CA 90210
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <FiPhone size={22} color="#FFD54A" style={{ marginTop: 4 }} />
                  <Box>
                    <Typography sx={{ fontWeight: 700 }}>Phone Hotline</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                      +1 (800) TOY-SMILE<br />
                      +1 (800) 869-7645
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <FiMail size={22} color="#3BC9DB" style={{ marginTop: 4 }} />
                  <Box>
                    <Typography sx={{ fontWeight: 700 }}>Email Support</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                      smiles@sarcasticshoppy.com<br />
                      complaints.teddy@sarcasticshoppy.com
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <FiClock size={22} color="#E03131" style={{ marginTop: 4 }} />
                  <Box>
                    <Typography sx={{ fontWeight: 700 }}>Business Hours</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: Closed (Toys are sleeping)
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
            </Card>

            {/* Styled Google Map Placeholder */}
            <Card sx={{ border: '1px solid #E2E8F0', borderRadius: 4, overflow: 'hidden' }}>
              <Box
                sx={{
                  height: 240,
                  bgcolor: '#E2E8F0',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundImage: 'radial-gradient(#CBD5E1 20%, transparent 20%)',
                  backgroundSize: '16px 16px',
                  position: 'relative'
                }}
              >
                {/* Decorative CSS Map styling */}
                <Box sx={{ width: 140, height: 140, borderRadius: '50%', bgcolor: 'rgba(255, 122, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Typography variant="h2">🗺️</Typography>
                </Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mt: 2 }}>Interactive Google Map</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>Toytown HQ, CA 90210</Typography>
              </Box>
            </Card>
          </Stack>
        </Grid>

        {/* Contact Form */}
        <Grid item xs={12} md={7}>
          <Card sx={{ p: 4, height: '100%', border: '1px solid #E2E8F0', borderRadius: 4 }}>
            <Typography variant="h6" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, mb: 3 }}>
              Send Us a Message
            </Typography>
            <form onSubmit={handleSubmit}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Full Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    fullWidth
                    size="small"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    fullWidth
                    size="small"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    fullWidth
                    type="email"
                    size="small"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    fullWidth
                    size="small"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Message Description"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    fullWidth
                    multiline
                    rows={6}
                    size="small"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    endIcon={<FiSend />}
                    sx={{ color: '#FFF', py: 1.5, px: 4 }}
                  >
                    Send Message
                  </Button>
                </Grid>
              </Grid>
            </form>
          </Card>
        </Grid>
      </Grid>

      {/* 2. FAQ ACCORDION SECTION */}
      <Box id="faq" sx={{ py: 4 }}>
        <Stack alignItems="center" spacing={1} sx={{ mb: 5 }}>
          <FiMessageSquare size={32} color="#FF7A00" />
          <Typography variant="h4" sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 800, textAlign: 'center' }}>
            Frequently Asked Questions
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
            Before contacting us, check if we have already sarcastically answered your question here.
          </Typography>
        </Stack>

        <Box sx={{ maxWidth: 800, mx: 'auto' }}>
          {FAQS.map((faq, idx) => (
            <Accordion key={idx} sx={{ mb: 2, border: '1px solid #E2E8F0', borderRadius: '12px !important', boxShadow: 'none', '&:before': { display: 'none' } }}>
              <AccordionSummary expandIcon={<FiChevronDown />} sx={{ py: 1 }}>
                <Typography sx={{ fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: 16 }}>
                  {faq.question}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 3, pb: 3 }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Box>
    </Container>
  );
}
