"use client";

import React from "react";
import { Box, Container, Typography, TextField, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

const resolveWebhookEndpoint = () => {
  return process.env.NEXT_PUBLIC_WEBHOOK_URL || 
    'https://n8n-excollo.azurewebsites.net/webhook/f0e8b760-7674-4021-9c53-e0c56acb5351';
};

export default function SeoArticleGenerator() {
  const [searchInput, setSearchInput] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [generatedContent, setGeneratedContent] = React.useState({
    title: "",
    slug: "",
    metaDescription: "",
    strategySummary: "",
    article: ""
  });

  const handleSearch = async () => {
    const trimmed = searchInput.trim();
    if (!trimmed) return;

    setIsLoading(true);

    try {
      const webhookUrl = resolveWebhookEndpoint();

      const requestBody = {
        message: trimmed,
        text: trimmed,
        input: trimmed,
        query: trimmed,
        timestamp: new Date().toISOString()
      };

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }

      const rawResponseText = await response.text();

      let data;
      try {
        data = JSON.parse(rawResponseText);
      } catch (parseError) {
        data = { message: rawResponseText };
      }

      let articleData = data;
      if (Array.isArray(data) && data.length > 0) {
        articleData = data[0];
      }

      const title = articleData.title || data.title || `SEO Article: ${trimmed}`;
      const slug = articleData.slug || data.slug || trimmed.toLowerCase().replace(/\s+/g, '-');
      const metaDescription = articleData.meta_description || articleData.metaDescription || data.meta_description || data.metaDescription || `AI-generated SEO article about ${trimmed}`;

      let strategySummary = articleData.strategy_summary || articleData.strategySummary || data.strategy_summary || data.strategySummary || `This article was generated using AI for the topic: ${trimmed}`;

      if (typeof strategySummary === 'string' && strategySummary.startsWith('{')) {
        try {
          const parsedSummary = JSON.parse(strategySummary);
          if (parsedSummary.key_trend_insight && parsedSummary.content_angle) {
            strategySummary = `${parsedSummary.key_trend_insight}\n\n${parsedSummary.content_angle}`;
          }
        } catch (e) {
          // Use as is
        }
      }

      let articleContent = articleData.body || data.body || data.article || data.content || data.message || data.text || rawResponseText;

      if (typeof articleContent === 'string' && articleContent.startsWith('[')) {
        try {
          articleContent = JSON.parse(articleContent);
        } catch (e) {
          // Use as string
        }
      }

      if (Array.isArray(articleContent)) {
        articleContent = articleContent.map(section => {
          if (typeof section === 'object' && section.type && section.title && section.content) {
            const headingLevel = section.type === 'H1' ? '#' :
              section.type === 'H2' ? '##' :
                section.type === 'H3' ? '###' :
                  section.type === 'H4' ? '####' : '##';
            return `${headingLevel} ${section.title}\n\n${section.content}`;
          } else if (typeof section === 'object' && section.title && section.content) {
            return `## ${section.title}\n\n${section.content}`;
          } else if (typeof section === 'string') {
            return section;
          }
          return JSON.stringify(section);
        }).join('\n\n');
      }

      setGeneratedContent({
        title: title,
        slug: slug,
        metaDescription: metaDescription,
        strategySummary: strategySummary,
        article: articleContent || `Webhook response received but no content found. Raw response: ${rawResponseText}`
      });

      setSearchInput("");
    } catch (error) {
      console.error('Error calling SEO webhook:', error);
      setGeneratedContent({
        title: `Complete Guide to ${trimmed} - Best Practices and Tips`,
        slug: trimmed.toLowerCase().replace(/\s+/g, '-'),
        metaDescription: `Discover everything you need to know about ${trimmed}. Get expert insights, practical tips, and actionable strategies in this comprehensive guide.`,
        strategySummary: `This article targets the main keyword "${trimmed}" and related long-tail keywords. The content is structured for maximum SEO impact with proper heading hierarchy, internal linking opportunities, and user engagement focus.`,
        article: `# Complete Guide to ${trimmed}\n\n## Introduction\nWelcome to the ultimate guide on ${trimmed}. In this comprehensive article, we'll explore everything you need to know to master this topic.\n\n## What is ${trimmed}?\n${trimmed} is a crucial concept that plays a significant role in today's digital landscape...\n\n## Key Benefits\n- Enhanced understanding\n- Practical applications\n- Real-world implementation\n- Measurable results\n\n## Best Practices\nWhen working with ${trimmed}, it's essential to follow these proven strategies...\n\n## Conclusion\nBy implementing these ${trimmed} strategies, you'll be well-equipped to achieve your goals and see meaningful results.`
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch();
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "#000", color: "#fff", position: 'relative' }}>
      {/* Background Gradient */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: { xs: "100%", md: "88%" },
          height: { xs: "120px", sm: "140px", md: "160px" },
          background: `radial-gradient(ellipse at top, rgba(154, 106, 255, 0.6) 0%, rgba(0, 0, 0, 0) 60%)`,
          zIndex: 1,
          opacity: 1,
        }}
      />

      <Container
        maxWidth="xl"
        sx={{
          pt: { xs: 8, sm: 10, md: 12 },
          px: { xs: 2, sm: 3, md: 4 },
          position: 'relative',
          zIndex: 2,
          minHeight: "100vh",
        }}
      >
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: { xs: 32, sm: 40, md: 56, lg: 64 },
            textAlign: 'center',
            fontFamily: '"Inter", sans-serif',
            lineHeight: { xs: 1.1, sm: 1.2 },
            mb: { xs: 2, sm: 3 }
          }}
        >
          SEO Article{' '}
          <Box component="span" sx={{
            background: 'linear-gradient(180deg, #2579E3 0%, #8E54F7 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Generator
          </Box>
        </Typography>

        <Typography
          sx={{
            mt: { xs: 1, sm: 2 },
            color: 'rgba(255,255,255,0.85)',
            maxWidth: { xs: '100%', sm: 700, md: 800 },
            textAlign: 'center',
            mx: 'auto',
            fontSize: { xs: 16, sm: 18 },
            lineHeight: { xs: 1.5, sm: 1.6 },
            px: { xs: 2, sm: 0 },
            mb: { xs: 4, sm: 6 }
          }}
        >
          Create comprehensive, search-engine-optimized content tailored to your specific keywords and topics. Generate engaging articles with proper meta descriptions, strategic keyword placement, and compelling titles that rank well and convert readers.
        </Typography>

        {/* Search Interface */}
        <Box sx={{
          mt: { xs: 3, sm: 4, md: 5 },
          display: 'flex',
          justifyContent: 'center',
          px: { xs: 1, sm: 0 }
        }}>
          <Box sx={{
            display: 'flex',
            maxWidth: 600,
            width: '100%',
            gap: 1
          }}>
            <TextField
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter your topic or keywords..."
              fullWidth
              variant="outlined"
              disabled={isLoading}
              InputProps={{
                sx: {
                  color: '#fff',
                  fontSize: { xs: 15, sm: 16 },
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255,255,255,0.2)'
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#7e22ce'
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#7e22ce'
                  },
                  '&.Mui-disabled': {
                    color: 'rgba(255,255,255,0.5)',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.1)' }
                  },
                  '& .MuiInputBase-input::placeholder': {
                    color: 'rgba(255,255,255,0.5)',
                    opacity: 1
                  }
                },
              }}
            />
            <IconButton
              color="primary"
              onClick={handleSearch}
              disabled={!searchInput.trim() || isLoading}
              sx={{
                background: '#7e22ce',
                minWidth: { xs: 40, sm: 48 },
                height: { xs: 40, sm: 48 },
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                '&:hover': { background: '#6b21a8' },
                '&:disabled': {
                  background: 'rgba(126, 34, 206, 0.3)',
                  opacity: 0.5
                }
              }}
            >
              <SearchIcon sx={{ color: '#fff', fontSize: { xs: 20, sm: 24 } }} />
            </IconButton>
          </Box>
        </Box>

        {/* Loading Indicator */}
        {isLoading && (
          <Box sx={{
            mt: 3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
            py: 4
          }}>
            <Box sx={{
              width: { xs: 40, sm: 50 },
              height: { xs: 40, sm: 50 },
              border: '4px solid rgba(126, 34, 206, 0.3)',
              borderTop: '4px solid #7e22ce',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              '@keyframes spin': {
                '0%': { transform: 'rotate(0deg)' },
                '100%': { transform: 'rotate(360deg)' }
              }
            }} />
            <Typography sx={{
              fontSize: { xs: 14, sm: 16 },
              color: 'rgba(255,255,255,0.8)',
              textAlign: 'center'
            }}>
              Generating your SEO article...
            </Typography>
          </Box>
        )}

        {/* Generated Content Display */}
        {(generatedContent.title || generatedContent.slug || generatedContent.metaDescription || generatedContent.strategySummary || generatedContent.article) && (
          <Box sx={{
            mt: { xs: 3, sm: 4, md: 5 },
            mx: 'auto',
            width: '100%',
            maxWidth: { xs: '100%', sm: 800, md: 1000 },
            background: 'rgba(0,0,0,0.3)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(126, 34, 206, 0.3)',
            borderRadius: 2,
            p: { xs: 2, sm: 3, md: 4 }
          }}>

            {generatedContent.title && (
              <Box sx={{ mb: 3 }}>
                <Typography sx={{
                  fontSize: { xs: 16, sm: 18 },
                  fontWeight: 600,
                  color: '#7e22ce',
                  mb: 1
                }}>
                  Title
                </Typography>
                <Typography sx={{
                  fontSize: { xs: 14, sm: 16 },
                  color: 'rgba(255,255,255,0.9)',
                  wordWrap: 'break-word'
                }}>
                  {generatedContent.title}
                </Typography>
              </Box>
            )}

            {generatedContent.slug && (
              <Box sx={{ mb: 3 }}>
                <Typography sx={{
                  fontSize: { xs: 16, sm: 18 },
                  fontWeight: 600,
                  color: '#7e22ce',
                  mb: 1
                }}>
                  Slug
                </Typography>
                <Typography sx={{
                  fontSize: { xs: 14, sm: 16 },
                  color: 'rgba(255,255,255,0.9)',
                  wordWrap: 'break-word',
                  fontFamily: 'monospace'
                }}>
                  {generatedContent.slug}
                </Typography>
              </Box>
            )}

            {generatedContent.metaDescription && (
              <Box sx={{ mb: 3 }}>
                <Typography sx={{
                  fontSize: { xs: 16, sm: 18 },
                  fontWeight: 600,
                  color: '#7e22ce',
                  mb: 1
                }}>
                  Meta Description
                </Typography>
                <Typography sx={{
                  fontSize: { xs: 14, sm: 16 },
                  color: 'rgba(255,255,255,0.9)',
                  wordWrap: 'break-word'
                }}>
                  {generatedContent.metaDescription}
                </Typography>
              </Box>
            )}

            {generatedContent.strategySummary && (
              <Box sx={{ mb: 3 }}>
                <Typography sx={{
                  fontSize: { xs: 16, sm: 18 },
                  fontWeight: 600,
                  color: '#7e22ce',
                  mb: 1
                }}>
                  Strategy Summary
                </Typography>
                <Typography sx={{
                  fontSize: { xs: 14, sm: 16 },
                  color: 'rgba(255,255,255,0.9)',
                  wordWrap: 'break-word',
                  whiteSpace: 'pre-wrap'
                }}>
                  {generatedContent.strategySummary}
                </Typography>
              </Box>
            )}

            {generatedContent.article && (
              <Box sx={{ mb: 0 }}>
                <Typography sx={{
                  fontSize: { xs: 16, sm: 18 },
                  fontWeight: 600,
                  color: '#7e22ce',
                  mb: 1
                }}>
                  Article
                </Typography>
                <Box sx={{
                  color: 'rgba(255,255,255,0.9)',
                  wordWrap: 'break-word',
                  lineHeight: 1.6
                }}>
                  {generatedContent.article.split('\n').map((line, index) => {
                    if (line.startsWith('# ')) {
                      return <Typography key={index} component="h1" sx={{ fontSize: { xs: 24, sm: 28 }, fontWeight: 700, color: '#7e22ce', mb: 2, mt: 3 }}>{line.substring(2)}</Typography>;
                    } else if (line.startsWith('## ')) {
                      return <Typography key={index} component="h2" sx={{ fontSize: { xs: 20, sm: 24 }, fontWeight: 600, color: '#7e22ce', mb: 1.5, mt: 2.5 }}>{line.substring(3)}</Typography>;
                    } else if (line.startsWith('### ')) {
                      return <Typography key={index} component="h3" sx={{ fontSize: { xs: 18, sm: 20 }, fontWeight: 600, color: '#8E54F7', mb: 1, mt: 2 }}>{line.substring(4)}</Typography>;
                    } else if (line.startsWith('#### ')) {
                      return <Typography key={index} component="h4" sx={{ fontSize: { xs: 16, sm: 18 }, fontWeight: 600, color: '#8E54F7', mb: 1, mt: 1.5 }}>{line.substring(5)}</Typography>;
                    } else if (line.trim() === '') {
                      return <Box key={index} sx={{ mb: 1 }} />;
                    } else {
                      return <Typography key={index} component="p" sx={{ fontSize: { xs: 14, sm: 16 }, mb: 1.5, lineHeight: 1.6 }}>{line}</Typography>;
                    }
                  })}
                </Box>
              </Box>
            )}
          </Box>
        )}
      </Container>
    </Box>
  );
}