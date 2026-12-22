# Integrative Weather Lab

**Student Name:** Labiaga, Emmanuel E.

**Section:** LFCA322E020

## Project Description

This project is a Weather Dashboard Application that uses the Open-Meteo REST API to retrieve and display current weather information based on geographic coordinates.

## Post-Lab Analysis

### 1. Control Flow Analysis

The browser's fetch() function is an API because it provides predefined methods for making HTTP requests. The Open-Meteo service is a REST API that allows applications to retrieve weather information. A library provides reusable code, while a framework provides a structure for application development and controls the execution flow. In this activity, no external library or framework was required.

### 2. Statelessness in REST

The Open-Meteo GET request is considered stateless because each request contains all the information needed by the server to process it. The client must include the latitude, longitude, and requested endpoint parameters in every request. The server does not need to remember previous requests.

### 3. Version Control Hygiene

Using a separate feature branch keeps new application code isolated from the main branch. A Pull Request allows developers to review and check changes before merging. This reduces the risk of introducing errors into the main branch and makes collaboration safer.
