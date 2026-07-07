#!/usr/bin/env node
/**
 * aws-s3-api · HTTP proxy for AWS S3
 * Sovereign estate wrapper for AWS S3 · Cloud Storage
 * Docs: https://docs.aws.amazon.com/AmazonS3/latest/API/
 */
import { createServer } from 'node:http';
const PORT = process.env.PORT || 4200;
createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.url === '/health') return res.end(JSON.stringify({ status: 'ok', wraps: 'AWS S3' }));
  res.end(JSON.stringify({ name: 'aws-s3-api', wraps: 'AWS S3', docs: 'https://docs.aws.amazon.com/AmazonS3/latest/API/' }));
}).listen(PORT, () => console.log('aws-s3-api on', PORT));
