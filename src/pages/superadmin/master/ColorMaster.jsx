import React, { useMemo, useState } from 'react';
import MasterLayout from './components/MasterLayout';
import { StatusBadge } from '../../../components/SharedComponents';

export default function ColorMaster() {
  const hexMap = useMemo(() => ({
    2001: '#B5E61D',
    2154: '#F7D358',
    2027: '#E3B505',
    2170: '#F4B6C2',
    2185: '#C0504D',
    2196: '#3C78D8',
    2077: '#D9D2E9',
    2060: '#A64D79',
    2223: '#76A5AF',
    2234: '#B6D7A8',
    2245: '#D9EAD3',
    2255: '#D5A6BD',
    2271: '#FCE5CD',
    2279: '#C27BA0',
    2127: '#A0522D',
    2297: '#C9B7A5',
    3001: '#C0C0C0',
  }), []);

  const [data, setData] = useState([
    { id: 1, position: 'Pos 01', card: 'Card 01', threadNo: 2001, hex: '#D0FB96', status: 'Active' },
    { id: 2, position: 'Pos 05', card: 'Card 03', threadNo: 2163, hex: '#6E5025', status: 'Active' },
    { id: 3, position: 'Pos 02', card: 'Card 01', threadNo: 2002, hex: '#4BA29B', status: 'Active' },
    { id: 4, position: 'Pos 08', card: 'Card 03', threadNo: 2164, hex: '#C3E403', status: 'Active' },
    { id: 5, position: 'Pos 03', card: 'Card 01', threadNo: 2003, hex: '#A59102', status: 'Active' },
    { id: 6, position: 'Pos 09', card: 'Card 03', threadNo: 2165, hex: '#8929C7', status: 'Active' },
    { id: 7, position: 'Pos 05', card: 'Card 01', threadNo: 2004, hex: '#B8B4B7', status: 'Active' },
    { id: 8, position: 'Pos 10', card: 'Card 03', threadNo: 2166, hex: '#32E056', status: 'Active' },
    { id: 9, position: 'Pos 07', card: 'Card 01', threadNo: 2005, hex: '#D47268', status: 'Active' },
    { id: 10, position: 'Pos 11', card: 'Card 03', threadNo: 2167, hex: '#2596A5', status: 'Active' },
    { id: 11, position: 'Pos 09', card: 'Card 01', threadNo: 2006, hex: '#EA5A48', status: 'Active' },
    { id: 12, position: 'Pos 14', card: 'Card 03', threadNo: 2168, hex: '#41E763', status: 'Active' },
    { id: 13, position: 'Pos 10', card: 'Card 01', threadNo: 2007, hex: '#A00E5E', status: 'Active' },
    { id: 14, position: 'Pos 17', card: 'Card 03', threadNo: 2169, hex: '#BD0CC8', status: 'Active' },
    { id: 15, position: 'Pos 13', card: 'Card 01', threadNo: 2008, hex: '#EF8446', status: 'Active' },
    { id: 16, position: 'Pos 01', card: 'Card 04', threadNo: 2170, hex: '#88A839', status: 'Active' },
    { id: 17, position: 'Pos 14', card: 'Card 01', threadNo: 2009, hex: '#F1981E', status: 'Active' },
    { id: 18, position: 'Pos 02', card: 'Card 04', threadNo: 2171, hex: '#F8E59F', status: 'Active' },
    { id: 19, position: 'Pos 15', card: 'Card 01', threadNo: 2010, hex: '#D7A846', status: 'Active' },
    { id: 20, position: 'Pos 03', card: 'Card 04', threadNo: 2172, hex: '#9978B7', status: 'Active' },
    { id: 21, position: 'Pos 16', card: 'Card 01', threadNo: 2011, hex: '#C8758B', status: 'Active' },
    { id: 22, position: 'Pos 05', card: 'Card 04', threadNo: 2173, hex: '#7BC1EC', status: 'Active' },
    { id: 23, position: 'Pos 17', card: 'Card 01', threadNo: 2012, hex: '#253614', status: 'Active' },
    { id: 24, position: 'Pos 06', card: 'Card 04', threadNo: 2174, hex: '#D1A21D', status: 'Active' },
    { id: 25, position: 'Pos 18', card: 'Card 01', threadNo: 2013, hex: '#8038DA', status: 'Active' },
    { id: 26, position: 'Pos 13', card: 'Card 04', threadNo: 2175, hex: '#211C1E', status: 'Active' },
    { id: 27, position: 'Pos 08', card: 'Card 01', threadNo: 2014, hex: '#CEE8D6', status: 'Active' },
    { id: 28, position: 'Pos 17', card: 'Card 04', threadNo: 2176, hex: '#0234C5', status: 'Active' },
    { id: 29, position: 'Pos 06', card: 'Card 01', threadNo: 2015, hex: '#65D2EA', status: 'Active' },
    { id: 30, position: 'Pos 01', card: 'Card 05', threadNo: 2177, hex: '#BB1662', status: 'Active' },
    { id: 31, position: 'Pos 02', card: 'Card 02', threadNo: 2016, hex: '#95192C', status: 'Active' },
    { id: 32, position: 'Pos 02', card: 'Card 05', threadNo: 2178, hex: '#169779', status: 'Active' },
    { id: 33, position: 'Pos 03', card: 'Card 02', threadNo: 2017, hex: '#8D8818', status: 'Active' },
    { id: 34, position: 'Pos 05', card: 'Card 05', threadNo: 2179, hex: '#12B1E4', status: 'Active' },
    { id: 35, position: 'Pos 05', card: 'Card 02', threadNo: 2018, hex: '#84DDFB', status: 'Active' },
    { id: 36, position: 'Pos 08', card: 'Card 05', threadNo: 2180, hex: '#3A1DD9', status: 'Active' },
    { id: 37, position: 'Pos 06', card: 'Card 02', threadNo: 2019, hex: '#EA6B2E', status: 'Active' },
    { id: 38, position: 'Pos 09', card: 'Card 05', threadNo: 2181, hex: '#100D9F', status: 'Active' },
    { id: 39, position: 'Pos 07', card: 'Card 02', threadNo: 2020, hex: '#7B7A53', status: 'Active' },
    { id: 40, position: 'Pos 10', card: 'Card 05', threadNo: 2182, hex: '#D51B41', status: 'Active' },
    { id: 41, position: 'Pos 08', card: 'Card 02', threadNo: 2021, hex: '#05A5CF', status: 'Active' },
    { id: 42, position: 'Pos 14', card: 'Card 05', threadNo: 2183, hex: '#2056D8', status: 'Active' },
    { id: 43, position: 'Pos 09', card: 'Card 02', threadNo: 2022, hex: '#3A8241', status: 'Active' },
    { id: 44, position: 'Pos 15', card: 'Card 05', threadNo: 2184, hex: '#00A03E', status: 'Active' },
    { id: 45, position: 'Pos 11', card: 'Card 02', threadNo: 2023, hex: '#5531A5', status: 'Active' },
    { id: 46, position: 'Pos 01', card: 'Card 06', threadNo: 2185, hex: '#F12EE9', status: 'Active' },
    { id: 47, position: 'Pos 09', card: 'Card 04', threadNo: 2024, hex: '#07811D', status: 'Active' },
    { id: 48, position: 'Pos 04', card: 'Card 06', threadNo: 2186, hex: '#81B383', status: 'Active' },
    { id: 49, position: 'Pos 04', card: 'Card 03', threadNo: 2025, hex: '#312351', status: 'Active' },
    { id: 50, position: 'Pos 05', card: 'Card 06', threadNo: 2187, hex: '#E2AD76', status: 'Active' },
    { id: 51, position: 'Pos 02', card: 'Card 03', threadNo: 2026, hex: '#C92A10', status: 'Active' },
    { id: 52, position: 'Pos 06', card: 'Card 06', threadNo: 2188, hex: '#B44050', status: 'Active' },
    { id: 53, position: 'Pos 01', card: 'Card 03', threadNo: 2027, hex: '#9F62B8', status: 'Active' },
    { id: 54, position: 'Pos 08', card: 'Card 06', threadNo: 2189, hex: '#1C6A01', status: 'Active' },
    { id: 55, position: 'Pos 08', card: 'Card 12', threadNo: 2028, hex: '#D860ED', status: 'Active' },
    { id: 56, position: 'Pos 10', card: 'Card 06', threadNo: 2190, hex: '#0A8725', status: 'Active' },
    { id: 57, position: 'Pos 18', card: 'Card 02', threadNo: 2029, hex: '#093B60', status: 'Active' },
    { id: 58, position: 'Pos 13', card: 'Card 06', threadNo: 2191, hex: '#71560C', status: 'Active' },
    { id: 59, position: 'Pos 18', card: 'Card 15', threadNo: 2030, hex: '#2D579D', status: 'Active' },
    { id: 60, position: 'Pos 14', card: 'Card 06', threadNo: 2192, hex: '#14EA0D', status: 'Active' },
    { id: 61, position: 'Pos 04', card: 'Card 04', threadNo: 2031, hex: '#88EF51', status: 'Active' },
    { id: 62, position: 'Pos 15', card: 'Card 06', threadNo: 2193, hex: '#CA0DAE', status: 'Active' },
    { id: 63, position: 'Pos 12', card: 'Card 14', threadNo: 2032, hex: '#535269', status: 'Active' },
    { id: 64, position: 'Pos 16', card: 'Card 06', threadNo: 2194, hex: '#CDF1E2', status: 'Active' },
    { id: 65, position: 'Pos 06', card: 'Card 03', threadNo: 2033, hex: '#A5A617', status: 'Active' },
    { id: 66, position: 'Pos 18', card: 'Card 06', threadNo: 2195, hex: '#8C5F6E', status: 'Active' },
    { id: 67, position: 'Pos 07', card: 'Card 03', threadNo: 2034, hex: '#D198BD', status: 'Active' },
    { id: 68, position: 'Pos 01', card: 'Card 07', threadNo: 2196, hex: '#25DB67', status: 'Active' },
    { id: 69, position: 'Pos 03', card: 'Card 05', threadNo: 2035, hex: '#2B0F65', status: 'Active' },
    { id: 70, position: 'Pos 06', card: 'Card 07', threadNo: 2197, hex: '#EA119A', status: 'Active' },
    { id: 71, position: 'Pos 04', card: 'Card 05', threadNo: 2036, hex: '#F48C04', status: 'Active' },
    { id: 72, position: 'Pos 07', card: 'Card 07', threadNo: 2198, hex: '#6832A7', status: 'Active' },
    { id: 73, position: 'Pos 06', card: 'Card 05', threadNo: 2037, hex: '#23D2E1', status: 'Active' },
    { id: 74, position: 'Pos 09', card: 'Card 07', threadNo: 2199, hex: '#1145A3', status: 'Active' },
    { id: 75, position: 'Pos 07', card: 'Card 05', threadNo: 2038, hex: '#255791', status: 'Active' },
    { id: 76, position: 'Pos 10', card: 'Card 07', threadNo: 2200, hex: '#5249EE', status: 'Active' },
    { id: 77, position: 'Pos 12', card: 'Card 03', threadNo: 2039, hex: '#A48564', status: 'Active' },
    { id: 78, position: 'Pos 13', card: 'Card 07', threadNo: 2201, hex: '#E45823', status: 'Active' },
    { id: 79, position: 'Pos 13', card: 'Card 03', threadNo: 2040, hex: '#4C144C', status: 'Active' },
    { id: 80, position: 'Pos 17', card: 'Card 07', threadNo: 2202, hex: '#DD28E5', status: 'Active' },
    { id: 81, position: 'Pos 15', card: 'Card 03', threadNo: 2041, hex: '#89885F', status: 'Active' },
    { id: 82, position: 'Pos 18', card: 'Card 07', threadNo: 2203, hex: '#2D969E', status: 'Active' },
    { id: 83, position: 'Pos 16', card: 'Card 03', threadNo: 2042, hex: '#71E09B', status: 'Active' },
    { id: 84, position: 'Pos 03', card: 'Card 08', threadNo: 2204, hex: '#4B4EDC', status: 'Active' },
    { id: 85, position: 'Pos 13', card: 'Card 05', threadNo: 2043, hex: '#D79C62', status: 'Active' },
    { id: 86, position: 'Pos 08', card: 'Card 08', threadNo: 2205, hex: '#06D5AE', status: 'Active' },
    { id: 87, position: 'Pos 11', card: 'Card 04', threadNo: 2044, hex: '#D8330F', status: 'Active' },
    { id: 88, position: 'Pos 09', card: 'Card 08', threadNo: 2206, hex: '#FEA9C1', status: 'Active' },
    { id: 89, position: 'Pos 12', card: 'Card 04', threadNo: 2045, hex: '#0189CA', status: 'Active' },
    { id: 90, position: 'Pos 10', card: 'Card 08', threadNo: 2207, hex: '#4AECFB', status: 'Active' },
    { id: 91, position: 'Pos 07', card: 'Card 04', threadNo: 2046, hex: '#387511', status: 'Active' },
    { id: 92, position: 'Pos 13', card: 'Card 08', threadNo: 2208, hex: '#CD3AFE', status: 'Active' },
    { id: 93, position: 'Pos 08', card: 'Card 04', threadNo: 2047, hex: '#A501BE', status: 'Active' },
    { id: 94, position: 'Pos 17', card: 'Card 08', threadNo: 2209, hex: '#DB116B', status: 'Active' },
    { id: 95, position: 'Pos 10', card: 'Card 04', threadNo: 2048, hex: '#051928', status: 'Active' },
    { id: 96, position: 'Pos 18', card: 'Card 08', threadNo: 2210, hex: '#1368BA', status: 'Active' },
    { id: 97, position: 'Pos 11', card: 'Card 04', threadNo: 2049, hex: '#06B133', status: 'Active' },
    { id: 98, position: 'Pos 02', card: 'Card 09', threadNo: 2211, hex: '#3323FE', status: 'Active' },
    { id: 99, position: 'Pos 12', card: 'Card 04', threadNo: 2050, hex: '#AEBF77', status: 'Active' },
    { id: 100, position: 'Pos 03', card: 'Card 09', threadNo: 2212, hex: '#05A704', status: 'Active' },
    { id: 101, position: 'Pos 14', card: 'Card 04', threadNo: 2051, hex: '#A9813E', status: 'Active' },
    { id: 102, position: 'Pos 05', card: 'Card 09', threadNo: 2213, hex: '#01894D', status: 'Active' },
    { id: 103, position: 'Pos 15', card: 'Card 04', threadNo: 2052, hex: '#584B98', status: 'Active' },
    { id: 104, position: 'Pos 06', card: 'Card 09', threadNo: 2214, hex: '#F3D9DE', status: 'Active' },
    { id: 105, position: 'Pos 16', card: 'Card 04', threadNo: 2053, hex: '#F3E52C', status: 'Active' },
    { id: 106, position: 'Pos 07', card: 'Card 09', threadNo: 2215, hex: '#02E656', status: 'Active' },
    { id: 107, position: 'Pos 16', card: 'Card 05', threadNo: 2054, hex: '#955CB5', status: 'Active' },
    { id: 108, position: 'Pos 08', card: 'Card 09', threadNo: 2216, hex: '#5938B4', status: 'Active' },
    { id: 109, position: 'Pos 17', card: 'Card 05', threadNo: 2055, hex: '#9AFEFC', status: 'Active' },
    { id: 110, position: 'Pos 09', card: 'Card 09', threadNo: 2217, hex: '#B5C015', status: 'Active' },
    { id: 111, position: 'Pos 18', card: 'Card 05', threadNo: 2056, hex: '#A96D3A', status: 'Active' },
    { id: 112, position: 'Pos 10', card: 'Card 09', threadNo: 2218, hex: '#B0DF22', status: 'Active' },
    { id: 113, position: 'Pos 02', card: 'Card 06', threadNo: 2057, hex: '#DF4FE8', status: 'Active' },
    { id: 114, position: 'Pos 14', card: 'Card 09', threadNo: 2219, hex: '#13111C', status: 'Active' },
    { id: 115, position: 'Pos 03', card: 'Card 06', threadNo: 2058, hex: '#1359AA', status: 'Active' },
    { id: 116, position: 'Pos 16', card: 'Card 09', threadNo: 2220, hex: '#D2A27E', status: 'Active' },
    { id: 117, position: 'Pos 18', card: 'Card 03', threadNo: 2059, hex: '#2EACE5', status: 'Active' },
    { id: 118, position: 'Pos 17', card: 'Card 09', threadNo: 2221, hex: '#598920', status: 'Active' },
    { id: 119, position: 'Pos 01', card: 'Card 09', threadNo: 2060, hex: '#F8C0C9', status: 'Active' },
    { id: 120, position: 'Pos 18', card: 'Card 09', threadNo: 2222, hex: '#934B53', status: 'Active' },
    { id: 121, position: 'Pos 07', card: 'Card 06', threadNo: 2061, hex: '#52DBB0', status: 'Active' },
    { id: 122, position: 'Pos 01', card: 'Card 10', threadNo: 2223, hex: '#04048A', status: 'Active' },
    { id: 123, position: 'Pos 08', card: 'Card 07', threadNo: 2062, hex: '#2D405B', status: 'Active' },
    { id: 124, position: 'Pos 02', card: 'Card 10', threadNo: 2224, hex: '#8CA8DA', status: 'Active' },
    { id: 125, position: 'Pos 04', card: 'Card 07', threadNo: 2063, hex: '#16BA72', status: 'Active' },
    { id: 126, position: 'Pos 03', card: 'Card 10', threadNo: 2225, hex: '#443DEC', status: 'Active' },
    { id: 127, position: 'Pos 05', card: 'Card 07', threadNo: 2064, hex: '#F8BF09', status: 'Active' },
    { id: 128, position: 'Pos 05', card: 'Card 10', threadNo: 2226, hex: '#01EEE5', status: 'Active' },
    { id: 129, position: 'Pos 09', card: 'Card 06', threadNo: 2065, hex: '#0AE3F7', status: 'Active' },
    { id: 130, position: 'Pos 06', card: 'Card 10', threadNo: 2227, hex: '#EFDF56', status: 'Active' },
    { id: 131, position: 'Pos 11', card: 'Card 06', threadNo: 2066, hex: '#6F4920', status: 'Active' },
    { id: 132, position: 'Pos 08', card: 'Card 10', threadNo: 2228, hex: '#4AE67A', status: 'Active' },
    { id: 133, position: 'Pos 12', card: 'Card 06', threadNo: 2067, hex: '#B5F1E8', status: 'Active' },
    { id: 134, position: 'Pos 09', card: 'Card 10', threadNo: 2229, hex: '#6CD931', status: 'Active' },
    { id: 135, position: 'Pos 17', card: 'Card 06', threadNo: 2068, hex: '#814A9C', status: 'Active' },
    { id: 136, position: 'Pos 10', card: 'Card 10', threadNo: 2230, hex: '#329E65', status: 'Active' },
    { id: 137, position: 'Pos 02', card: 'Card 07', threadNo: 2069, hex: '#325995', status: 'Active' },
    { id: 138, position: 'Pos 11', card: 'Card 10', threadNo: 2231, hex: '#2A8A81', status: 'Active' },
    { id: 139, position: 'Pos 03', card: 'Card 07', threadNo: 2070, hex: '#296472', status: 'Active' },
    { id: 140, position: 'Pos 12', card: 'Card 10', threadNo: 2232, hex: '#3E6260', status: 'Active' },
    { id: 141, position: 'Pos 11', card: 'Card 07', threadNo: 2071, hex: '#FB2E20', status: 'Active' },
    { id: 142, position: 'Pos 16', card: 'Card 10', threadNo: 2233, hex: '#E0F7A4', status: 'Active' },
    { id: 143, position: 'Pos 12', card: 'Card 07', threadNo: 2072, hex: '#07CB5F', status: 'Active' },
    { id: 144, position: 'Pos 01', card: 'Card 11', threadNo: 2234, hex: '#653AC1', status: 'Active' },
    { id: 145, position: 'Pos 14', card: 'Card 07', threadNo: 2073, hex: '#4B86AB', status: 'Active' },
    { id: 146, position: 'Pos 03', card: 'Card 11', threadNo: 2235, hex: '#B0B79D', status: 'Active' },
    { id: 147, position: 'Pos 15', card: 'Card 07', threadNo: 2074, hex: '#1F4FE6', status: 'Active' },
    { id: 148, position: 'Pos 04', card: 'Card 11', threadNo: 2236, hex: '#3DD942', status: 'Active' },
    { id: 149, position: 'Pos 15', card: 'Card 09', threadNo: 2075, hex: '#CBEF46', status: 'Active' },
    { id: 150, position: 'Pos 05', card: 'Card 11', threadNo: 2237, hex: '#B166B5', status: 'Active' },
    { id: 151, position: 'Pos 16', card: 'Card 07', threadNo: 2076, hex: '#6492D3', status: 'Active' },
    { id: 152, position: 'Pos 06', card: 'Card 11', threadNo: 2238, hex: '#295235', status: 'Active' },
    { id: 153, position: 'Pos 01', card: 'Card 08', threadNo: 2077, hex: '#819E3D', status: 'Active' },
    { id: 154, position: 'Pos 07', card: 'Card 11', threadNo: 2239, hex: '#487D4C', status: 'Active' },
    { id: 155, position: 'Pos 02', card: 'Card 08', threadNo: 2078, hex: '#F41058', status: 'Active' },
    { id: 156, position: 'Pos 10', card: 'Card 11', threadNo: 2240, hex: '#D4DD11', status: 'Active' },
    { id: 157, position: 'Pos 11', card: 'Card 08', threadNo: 2079, hex: '#654AD6', status: 'Active' },
    { id: 158, position: 'Pos 11', card: 'Card 11', threadNo: 2241, hex: '#B6E323', status: 'Active' },
    { id: 159, position: 'Pos 12', card: 'Card 08', threadNo: 2080, hex: '#54FF9E', status: 'Active' },
    { id: 160, position: 'Pos 12', card: 'Card 11', threadNo: 2242, hex: '#1A3F91', status: 'Active' },
    { id: 161, position: 'Pos 04', card: 'Card 08', threadNo: 2081, hex: '#0070D2', status: 'Active' },
    { id: 162, position: 'Pos 13', card: 'Card 11', threadNo: 2243, hex: '#90AEF9', status: 'Active' },
    { id: 163, position: 'Pos 05', card: 'Card 08', threadNo: 2082, hex: '#850AF9', status: 'Active' },
    { id: 164, position: 'Pos 18', card: 'Card 11', threadNo: 2244, hex: '#3147DA', status: 'Active' },
    { id: 165, position: 'Pos 06', card: 'Card 08', threadNo: 2083, hex: '#3E9E39', status: 'Active' },
    { id: 166, position: 'Pos 01', card: 'Card 12', threadNo: 2245, hex: '#109078', status: 'Active' },
    { id: 167, position: 'Pos 07', card: 'Card 08', threadNo: 2084, hex: '#A088EA', status: 'Active' },
    { id: 168, position: 'Pos 04', card: 'Card 12', threadNo: 2246, hex: '#758A06', status: 'Active' },
    { id: 169, position: 'Pos 04', card: 'Card 09', threadNo: 2085, hex: '#E0A209', status: 'Active' },
    { id: 170, position: 'Pos 05', card: 'Card 12', threadNo: 2247, hex: '#DF1F1D', status: 'Active' },
    { id: 171, position: 'Pos 14', card: 'Card 08', threadNo: 2086, hex: '#F80FF3', status: 'Active' },
    { id: 172, position: 'Pos 07', card: 'Card 12', threadNo: 2248, hex: '#BE6C7B', status: 'Active' },
    { id: 173, position: 'Pos 15', card: 'Card 08', threadNo: 2087, hex: '#4D6B3E', status: 'Active' },
    { id: 174, position: 'Pos 09', card: 'Card 12', threadNo: 2249, hex: '#243FAC', status: 'Active' },
    { id: 175, position: 'Pos 16', card: 'Card 08', threadNo: 2088, hex: '#D3A7F4', status: 'Active' },
    { id: 176, position: 'Pos 11', card: 'Card 12', threadNo: 2250, hex: '#A07C2F', status: 'Active' },
    { id: 177, position: 'Pos 04', card: 'Card 10', threadNo: 2089, hex: '#BF424C', status: 'Active' },
    { id: 178, position: 'Pos 13', card: 'Card 12', threadNo: 2251, hex: '#D5E2C0', status: 'Active' },
    { id: 179, position: 'Pos 07', card: 'Card 10', threadNo: 2090, hex: '#26F5BD', status: 'Active' },
    { id: 180, position: 'Pos 14', card: 'Card 12', threadNo: 2252, hex: '#635440', status: 'Active' },
    { id: 181, position: 'Pos 12', card: 'Card 10', threadNo: 2091, hex: '#0B1EC3', status: 'Active' },
    { id: 182, position: 'Pos 16', card: 'Card 12', threadNo: 2253, hex: '#CE6C92', status: 'Active' },
    { id: 183, position: 'Pos 13', card: 'Card 10', threadNo: 2092, hex: '#801272', status: 'Active' },
    { id: 184, position: 'Pos 18', card: 'Card 12', threadNo: 2254, hex: '#38651C', status: 'Active' },
    { id: 185, position: 'Pos 14', card: 'Card 10', threadNo: 2093, hex: '#B2AB00', status: 'Active' },
    { id: 186, position: 'Pos 01', card: 'Card 13', threadNo: 2255, hex: '#C2BA1B', status: 'Active' },
    { id: 187, position: 'Pos 17', card: 'Card 10', threadNo: 2094, hex: '#CF2226', status: 'Active' },
    { id: 188, position: 'Pos 02', card: 'Card 13', threadNo: 2256, hex: '#F6C79F', status: 'Active' },
    { id: 189, position: 'Pos 18', card: 'Card 10', threadNo: 2095, hex: '#2CD4E8', status: 'Active' },
    { id: 190, position: 'Pos 03', card: 'Card 13', threadNo: 2257, hex: '#D62884', status: 'Active' },
    { id: 191, position: 'Pos 11', card: 'Card 09', threadNo: 2096, hex: '#194CF6', status: 'Active' },
    { id: 192, position: 'Pos 04', card: 'Card 13', threadNo: 2258, hex: '#2D3ACD', status: 'Active' },
    { id: 193, position: 'Pos 13', card: 'Card 09', threadNo: 2097, hex: '#A03FA3', status: 'Active' },
    { id: 194, position: 'Pos 05', card: 'Card 13', threadNo: 2259, hex: '#04AD56', status: 'Active' },
    { id: 195, position: 'Pos 06', card: 'Card 13', threadNo: 2098, hex: '#A1D731', status: 'Active' },
    { id: 196, position: 'Pos 07', card: 'Card 13', threadNo: 2260, hex: '#4CB811', status: 'Active' },
    { id: 197, position: 'Pos 01', card: 'Card 11', threadNo: 2099, hex: '#978D76', status: 'Active' },
    { id: 198, position: 'Pos 08', card: 'Card 13', threadNo: 2261, hex: '#BBAA9D', status: 'Active' },
    { id: 199, position: 'Pos 01', card: 'Card 12', threadNo: 2100, hex: '#2CAD8F', status: 'Active' },
    { id: 200, position: 'Pos 09', card: 'Card 13', threadNo: 2262, hex: '#0233F3', status: 'Active' },
    { id: 201, position: 'Pos 02', card: 'Card 12', threadNo: 2101, hex: '#C5866E', status: 'Active' },
    { id: 202, position: 'Pos 10', card: 'Card 13', threadNo: 2263, hex: '#26505E', status: 'Active' },
    { id: 203, position: 'Pos 08', card: 'Card 11', threadNo: 2102, hex: '#8232E1', status: 'Active' },
    { id: 204, position: 'Pos 11', card: 'Card 13', threadNo: 2264, hex: '#CCBD8C', status: 'Active' },
    { id: 205, position: 'Pos 09', card: 'Card 11', threadNo: 2103, hex: '#7B1CE3', status: 'Active' },
    { id: 206, position: 'Pos 12', card: 'Card 13', threadNo: 2265, hex: '#66E8BA', status: 'Active' },
    { id: 207, position: 'Pos 12', card: 'Card 09', threadNo: 2104, hex: '#E7E236', status: 'Active' },
    { id: 208, position: 'Pos 13', card: 'Card 13', threadNo: 2266, hex: '#EB76C0', status: 'Active' },
    { id: 209, position: 'Pos 15', card: 'Card 11', threadNo: 2105, hex: '#24F0D2', status: 'Active' },
    { id: 210, position: 'Pos 14', card: 'Card 13', threadNo: 2267, hex: '#53ED35', status: 'Active' },
    { id: 211, position: 'Pos 16', card: 'Card 11', threadNo: 2106, hex: '#C63357', status: 'Active' },
    { id: 212, position: 'Pos 16', card: 'Card 13', threadNo: 2268, hex: '#2B8EBA', status: 'Active' },
    { id: 213, position: 'Pos 15', card: 'Card 13', threadNo: 2107, hex: '#9185F3', status: 'Active' },
    { id: 214, position: 'Pos 17', card: 'Card 13', threadNo: 2269, hex: '#51DE85', status: 'Active' },
    { id: 215, position: 'Pos 18', card: 'Card 11', threadNo: 2108, hex: '#931AF5', status: 'Active' },
    { id: 216, position: 'Pos 18', card: 'Card 13', threadNo: 2270, hex: '#CD0F74', status: 'Active' },
    { id: 217, position: 'Pos 17', card: 'Card 11', threadNo: 2109, hex: '#05546B', status: 'Active' },
    { id: 218, position: 'Pos 01', card: 'Card 14', threadNo: 2271, hex: '#A37603', status: 'Active' },
    { id: 219, position: 'Pos 06', card: 'Card 12', threadNo: 2110, hex: '#C3535F', status: 'Active' },
    { id: 220, position: 'Pos 04', card: 'Card 14', threadNo: 2272, hex: '#743394', status: 'Active' },
    { id: 221, position: 'Pos 10', card: 'Card 12', threadNo: 2111, hex: '#1A0A28', status: 'Active' },
    { id: 222, position: 'Pos 07', card: 'Card 14', threadNo: 2273, hex: '#074177', status: 'Active' },
    { id: 223, position: 'Pos 12', card: 'Card 12', threadNo: 2112, hex: '#A29D15', status: 'Active' },
    { id: 224, position: 'Pos 10', card: 'Card 14', threadNo: 2274, hex: '#95F8D9', status: 'Active' },
    { id: 225, position: 'Pos 15', card: 'Card 12', threadNo: 2113, hex: '#01931A', status: 'Active' },
    { id: 226, position: 'Pos 14', card: 'Card 14', threadNo: 2275, hex: '#CD0CBC', status: 'Active' },
    { id: 227, position: 'Pos 17', card: 'Card 12', threadNo: 2114, hex: '#51174A', status: 'Active' },
    { id: 228, position: 'Pos 15', card: 'Card 14', threadNo: 2276, hex: '#6150CC', status: 'Active' },
    { id: 229, position: 'Pos 02', card: 'Card 14', threadNo: 2115, hex: '#BDC462', status: 'Active' },
    { id: 230, position: 'Pos 16', card: 'Card 14', threadNo: 2277, hex: '#FE40FB', status: 'Active' },
    { id: 231, position: 'Pos 03', card: 'Card 14', threadNo: 2116, hex: '#4BA3C1', status: 'Active' },
    { id: 232, position: 'Pos 17', card: 'Card 14', threadNo: 2278, hex: '#CC7E2B', status: 'Active' },
    { id: 233, position: 'Pos 05', card: 'Card 14', threadNo: 2117, hex: '#393723', status: 'Active' },
    { id: 234, position: 'Pos 01', card: 'Card 15', threadNo: 2279, hex: '#966715', status: 'Active' },
    { id: 235, position: 'Pos 06', card: 'Card 14', threadNo: 2118, hex: '#92BBD3', status: 'Active' },
    { id: 236, position: 'Pos 02', card: 'Card 15', threadNo: 2280, hex: '#DC1662', status: 'Active' },
    { id: 237, position: 'Pos 08', card: 'Card 14', threadNo: 2119, hex: '#1B5230', status: 'Active' },
    { id: 238, position: 'Pos 05', card: 'Card 15', threadNo: 2281, hex: '#0F46C6', status: 'Active' },
    { id: 239, position: 'Pos 09', card: 'Card 14', threadNo: 2120, hex: '#44CD7A', status: 'Active' },
    { id: 240, position: 'Pos 06', card: 'Card 15', threadNo: 2282, hex: '#D6BCB4', status: 'Active' },
    { id: 241, position: 'Pos 11', card: 'Card 14', threadNo: 2121, hex: '#02B1BE', status: 'Active' },
    { id: 242, position: 'Pos 09', card: 'Card 15', threadNo: 2283, hex: '#716E1B', status: 'Active' },
    { id: 243, position: 'Pos 13', card: 'Card 14', threadNo: 2122, hex: '#ABDBEB', status: 'Active' },
    { id: 244, position: 'Pos 11', card: 'Card 15', threadNo: 2284, hex: '#80537A', status: 'Active' },
    { id: 245, position: 'Pos 03', card: 'Card 15', threadNo: 2123, hex: '#5A1E3A', status: 'Active' },
    { id: 246, position: 'Pos 13', card: 'Card 15', threadNo: 2285, hex: '#AE1EAA', status: 'Active' },
    { id: 247, position: 'Pos 04', card: 'Card 15', threadNo: 2124, hex: '#EF41D4', status: 'Active' },
    { id: 248, position: 'Pos 14', card: 'Card 15', threadNo: 2286, hex: '#FA2431', status: 'Active' },
    { id: 249, position: 'Pos 14', card: 'Card 02', threadNo: 2125, hex: '#A01286', status: 'Active' },
    { id: 250, position: 'Pos 15', card: 'Card 15', threadNo: 2287, hex: '#5B8E4F', status: 'Active' },
    { id: 251, position: 'Pos 17', card: 'Card 15', threadNo: 2126, hex: '#3B92D1', status: 'Active' },
    { id: 252, position: 'Pos 16', card: 'Card 15', threadNo: 2288, hex: '#C36142', status: 'Active' },
    { id: 253, position: 'Pos 01', card: 'Card 16', threadNo: 2127, hex: '#5227B6', status: 'Active' },
    { id: 254, position: 'Pos 02', card: 'Card 16', threadNo: 2289, hex: '#43351F', status: 'Active' },
    { id: 255, position: 'Pos 18', card: 'Card 14', threadNo: 2128, hex: '#BD5AF7', status: 'Active' },
    { id: 256, position: 'Pos 03', card: 'Card 16', threadNo: 2290, hex: '#117796', status: 'Active' },
    { id: 257, position: 'Pos 07', card: 'Card 15', threadNo: 2129, hex: '#CD4BB3', status: 'Active' },
    { id: 258, position: 'Pos 04', card: 'Card 16', threadNo: 2291, hex: '#98E6F1', status: 'Active' },
    { id: 259, position: 'Pos 08', card: 'Card 15', threadNo: 2130, hex: '#F15D33', status: 'Active' },
    { id: 260, position: 'Pos 08', card: 'Card 16', threadNo: 2292, hex: '#47810F', status: 'Active' },
    { id: 261, position: 'Pos 18', card: 'Card 04', threadNo: 2131, hex: '#A869CC', status: 'Active' },
    { id: 262, position: 'Pos 11', card: 'Card 16', threadNo: 2293, hex: '#5F6371', status: 'Active' },
    { id: 263, position: 'Pos 05', card: 'Card 16', threadNo: 2132, hex: '#F6E794', status: 'Active' },
    { id: 264, position: 'Pos 12', card: 'Card 16', threadNo: 2294, hex: '#229754', status: 'Active' },
    { id: 265, position: 'Pos 10', card: 'Card 05', threadNo: 2133, hex: '#C902B4', status: 'Active' },
    { id: 266, position: 'Pos 15', card: 'Card 16', threadNo: 2295, hex: '#16026D', status: 'Active' },
    { id: 267, position: 'Pos 06', card: 'Card 16', threadNo: 2134, hex: '#FCA078', status: 'Active' },
    { id: 268, position: 'Pos 16', card: 'Card 16', threadNo: 2296, hex: '#130F1A', status: 'Active' },
    { id: 269, position: 'Pos 12', card: 'Card 15', threadNo: 2135, hex: '#9A49A2', status: 'Active' },
    { id: 270, position: 'Pos 01', card: 'Card 17', threadNo: 2297, hex: '#E069EA', status: 'Active' },
    { id: 271, position: 'Pos 02', card: 'Card 17', threadNo: 2136, hex: '#4E62E7', status: 'Active' },
    { id: 272, position: 'Pos 03', card: 'Card 17', threadNo: 2298, hex: '#3DE568', status: 'Active' },
    { id: 273, position: 'Pos 13', card: 'Card 16', threadNo: 2137, hex: '#9BB6DE', status: 'Active' },
    { id: 274, position: 'Pos 05', card: 'Card 17', threadNo: 2299, hex: '#40B5F2', status: 'Active' },
    { id: 275, position: 'Pos 04', card: 'Card 17', threadNo: 2138, hex: '#194310', status: 'Active' },
    { id: 276, position: 'Pos 06', card: 'Card 17', threadNo: 2300, hex: '#46A558', status: 'Active' },
    { id: 277, position: 'Pos 13', card: 'Card 16', threadNo: 2139, hex: '#37D097', status: 'Active' },
    { id: 278, position: 'Pos 07', card: 'Card 17', threadNo: 2301, hex: '#2B45C6', status: 'Active' },
    { id: 279, position: 'Pos 14', card: 'Card 16', threadNo: 2140, hex: '#23C97E', status: 'Active' },
    { id: 280, position: 'Pos 08', card: 'Card 17', threadNo: 2302, hex: '#FFEDF5', status: 'Active' },
    { id: 281, position: 'Pos 09', card: 'Card 16', threadNo: 2141, hex: '#5D6646', status: 'Active' },
    { id: 282, position: 'Pos 09', card: 'Card 17', threadNo: 2303, hex: '#D827F1', status: 'Active' },
    { id: 283, position: 'Pos 10', card: 'Card 16', threadNo: 2142, hex: '#2A34AB', status: 'Active' },
    { id: 284, position: 'Pos 12', card: 'Card 17', threadNo: 2304, hex: '#E6C2DC', status: 'Active' },
    { id: 285, position: 'Pos 10', card: 'Card 17', threadNo: 2143, hex: '#9F44E9', status: 'Active' },
    { id: 286, position: 'Pos 15', card: 'Card 17', threadNo: 2305, hex: '#2D2CA7', status: 'Active' },
    { id: 287, position: 'Pos 17', card: 'Card 16', threadNo: 2144, hex: '#7DC1C7', status: 'Active' },
    { id: 288, position: 'Pos 16', card: 'Card 17', threadNo: 2306, hex: '#F976B5', status: 'Active' },
    { id: 289, position: 'Pos 18', card: 'Card 16', threadNo: 2145, hex: '#C182F9', status: 'Active' },
    { id: 290, position: 'Pos 01', card: 'Card 18', threadNo: 3001, hex: '#908C9A', status: 'Active' },
    { id: 291, position: 'Pos 11', card: 'Card 17', threadNo: 2146, hex: '#936A40', status: 'Active' },
    { id: 292, position: 'Pos 02', card: 'Card 18', threadNo: 3002, hex: '#D806CA', status: 'Active' },
    { id: 293, position: 'Pos 13', card: 'Card 17', threadNo: 2147, hex: '#0D73A2', status: 'Active' },
    { id: 294, position: 'Pos 03', card: 'Card 18', threadNo: 3003, hex: '#A43809', status: 'Active' },
    { id: 295, position: 'Pos 14', card: 'Card 17', threadNo: 2148, hex: '#E21E4E', status: 'Active' },
    { id: 296, position: 'Pos 04', card: 'Card 18', threadNo: 3004, hex: '#20479C', status: 'Active' },
    { id: 297, position: 'Pos 17', card: 'Card 17', threadNo: 2149, hex: '#D30960', status: 'Active' },
    { id: 298, position: 'Pos 05', card: 'Card 18', threadNo: 3005, hex: '#3A61ED', status: 'Active' },
    { id: 299, position: 'Pos 18', card: 'Card 17', threadNo: 2150, hex: '#24917D', status: 'Active' },
    { id: 300, position: 'Pos 06', card: 'Card 18', threadNo: 3006, hex: '#5F268D', status: 'Active' },
    { id: 301, position: 'Pos 04', card: 'Card 01', threadNo: 2151, hex: '#350DB0', status: 'Active' },
    { id: 302, position: 'Pos 07', card: 'Card 18', threadNo: 3007, hex: '#A724B9', status: 'Active' },
    { id: 303, position: 'Pos 11', card: 'Card 01', threadNo: 2152, hex: '#A486CD', status: 'Active' },
    { id: 304, position: 'Pos 08', card: 'Card 18', threadNo: 3008, hex: '#C02F9D', status: 'Active' },
    { id: 305, position: 'Pos 12', card: 'Card 01', threadNo: 2153, hex: '#CB8DA6', status: 'Active' },
    { id: 306, position: 'Pos 09', card: 'Card 18', threadNo: 3009, hex: '#EE16FA', status: 'Active' },
    { id: 307, position: 'Pos 01', card: 'Card 02', threadNo: 2154, hex: '#1E8C39', status: 'Active' },
    { id: 308, position: 'Pos 01', card: 'Card 18', threadNo: 3010, hex: '#22722A', status: 'Active' },
    { id: 309, position: 'Pos 04', card: 'Card 02', threadNo: 2155, hex: '#A381C2', status: 'Active' },
    { id: 310, position: 'Pos 04', card: 'Card 18', threadNo: 3011, hex: '#B1F62F', status: 'Active' },
    { id: 311, position: 'Pos 10', card: 'Card 02', threadNo: 2156, hex: '#EE26FC', status: 'Active' },
    { id: 312, position: 'Pos 10', card: 'Card 18', threadNo: 3012, hex: '#5A01F0', status: 'Active' },
    { id: 313, position: 'Pos 12', card: 'Card 02', threadNo: 2157, hex: '#D54259', status: 'Active' },
    { id: 314, position: 'Pos 12', card: 'Card 18', threadNo: 3013, hex: '#4110A1', status: 'Active' },
    { id: 315, position: 'Pos 13', card: 'Card 02', threadNo: 2158, hex: '#697E38', status: 'Active' },
    { id: 316, position: 'Pos 07', card: 'Card 18', threadNo: 4004, hex: '#F8EB27', status: 'Active' },
    { id: 317, position: 'Pos 15', card: 'Card 02', threadNo: 2159, hex: '#DDD9DD', status: 'Active' },
    { id: 318, position: 'Pos 08', card: 'Card 18', threadNo: 4005, hex: '#F23B3D', status: 'Active' },
    { id: 319, position: 'Pos 16', card: 'Card 02', threadNo: 2160, hex: '#181993', status: 'Active' },
    { id: 320, position: 'Pos 09', card: 'Card 18', threadNo: 4006, hex: '#671D8D', status: 'Active' },
    { id: 321, position: 'Pos 17', card: 'Card 02', threadNo: 2161, hex: '#333AC5', status: 'Active' },
    { id: 322, position: 'Pos 10', card: 'Card 18', threadNo: 4007, hex: '#AB8DF9', status: 'Active' },
    { id: 323, position: 'Pos 03', card: 'Card 03', threadNo: 2162, hex: '#86E784', status: 'Active' },
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [activeRecord, setActiveRecord] = useState(null);
  const [modalMode, setModalMode] = useState('add');
  const [errors, setErrors] = useState({});

  const handleAdd = (mode, record) => {
    setModalMode(mode);
    setActiveRecord(record || {});
    setModalOpen(true);
  };

  const handleSave = (finalize) => {
    const rec = activeRecord || {};
    const nextErrors = {};
    const isHex = (v) => /^#([0-9A-F]{6})$/i.test(v || '');
    const isThread = (v) => /^\d{4}$/.test(String(v || ''));
    if (!rec.position) nextErrors.position = 'Position is required';
    if (!rec.card) nextErrors.card = 'Card is required';
    if (!isThread(rec.threadNo)) nextErrors.threadNo = 'Enter 4-digit thread number';
    if (!rec.hex || !isHex(rec.hex)) nextErrors.hex = 'Enter valid HEX like #FF5733';
    const dup = data.some(d => d.position === rec.position && d.card === rec.card && d.id !== rec.id);
    if (dup) nextErrors.unique = 'Position + Card must be unique';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    if (modalMode === 'add') {
      const nextId = (data[data.length - 1]?.id || 0) + 1;
      setData(prev => [...prev, { ...rec, id: nextId, status: rec.status || 'Active' }]);
    } else if (modalMode === 'edit') {
      setData(prev => prev.map(d => d.id === rec.id ? { ...d, ...rec } : d));
    }
    if (finalize) setModalOpen(false);
  };

  const columns = [
    { key: 'id', label: 'ID', align: 'center', minWidth: 72, render: (row) => <span style={{ fontSize: '0.8rem', color: '#64748B' }}>{row.id}</span> },
    { key: 'position', label: 'Position', minWidth: 120, render: (row) => <span className="badge" style={{ background: '#F1F5F9', color: '#0F172A' }}>{row.position}</span> },
    { key: 'card', label: 'Card', minWidth: 120, render: (row) => <span className="badge" style={{ background: '#DBEAFE', color: '#1D4ED8' }}>{row.card}</span> },
    { key: 'threadNo', label: 'Thread No', minWidth: 120, render: (row) => <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#0F172A' }}>{row.threadNo}</span> },
    { key: 'preview', label: 'Color', minWidth: 120, render: (row) => <span className="color-swatch" style={{ background: row.hex }} /> },
    { key: 'hex', label: 'HEX Code', minWidth: 140, render: (row) => <span className="hex-tag">{row.hex}</span> },
    { key: 'status', label: 'Status', align: 'center', minWidth: 160, width: 160, render: (row) => (
      <div className="status-wrapper" style={{ justifyContent: 'center' }}>
        <label className="toggle">
          <input
            type="checkbox"
            checked={row.status === 'Active'}
            onChange={() => setData(prev => prev.map(d => d.id === row.id ? { ...d, status: d.status === 'Active' ? 'Inactive' : 'Active' } : d))}
          />
          <span className="slider" />
        </label>
        <span className={`status-text ${row.status === 'Active' ? 'active' : 'inactive'}`}>
          {row.status === 'Active' ? 'Active' : 'Inactive'}
        </span>
      </div>
    ) },
  ];

  const renderModalContent = (record, mode) => (
    <div className="grid grid-cols-2 gap-6">
      <div className="form-section col-span-2">
        <div className="form-section-title">Color Mapping</div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="mh-label">Position *</label>
            <select
              className="w-full mh-input"
              value={record?.position || ''}
              onChange={(e) => setActiveRecord(prev => ({ ...prev, position: e.target.value }))}
              disabled={mode === 'view'}
            >
              <option value="">Select...</option>
              {Array.from({ length: 18 }).map((_, i) => <option key={i} value={`Pos ${String(i+1).padStart(2,'0')}`}>Pos {String(i+1).padStart(2,'0')}</option>)}
            </select>
            {errors.position && <div className="form-error">{errors.position}</div>}
          </div>
          <div>
            <label className="mh-label">Card *</label>
            <select
              className="w-full mh-input"
              value={record?.card || ''}
              onChange={(e) => setActiveRecord(prev => ({ ...prev, card: e.target.value }))}
              disabled={mode === 'view'}
            >
              <option value="">Select...</option>
              {Array.from({ length: 18 }).map((_, i) => <option key={i} value={`Card ${String(i+1).padStart(2,'0')}`}>Card {String(i+1).padStart(2,'0')}</option>)}
            </select>
            {errors.card && <div className="form-error">{errors.card}</div>}
          </div>
          <div>
            <label className="mh-label">Thread Number *</label>
            <input
              type="text"
              className="w-full mh-input"
              value={record?.threadNo || ''}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '').slice(0,4);
                const hexAuto = hexMap[Number(val)];
                setActiveRecord(prev => ({ ...prev, threadNo: val, hex: hexAuto || prev.hex }));
              }}
              placeholder="e.g., 2001"
              disabled={mode === 'view'}
            />
            {errors.threadNo && <div className="form-error">{errors.threadNo}</div>}
            {errors.unique && <div className="form-error">{errors.unique}</div>}
          </div>
          <div>
            <label className="mh-label">HEX Color Code *</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                className="h-11 w-11 border border-gray-300 rounded cursor-pointer"
                value={record?.hex || '#000000'}
                onChange={(e) => setActiveRecord(prev => ({ ...prev, hex: e.target.value.toUpperCase() }))}
                disabled={mode === 'view'}
              />
              <input
                type="text"
                className="flex-1 mh-input uppercase"
                value={(record?.hex || '').toUpperCase()}
                onChange={(e) => setActiveRecord(prev => ({ ...prev, hex: e.target.value.toUpperCase() }))}
                placeholder="#000000"
                disabled={mode === 'view'}
              />
              <div className="swatch-32" style={{ background: record?.hex || '#000000' }}></div>
            </div>
            {errors.hex && <div className="form-error">{errors.hex}</div>}
          </div>
          <div>
            <label className="mh-label">Status</label>
            <select
              className="w-full mh-input"
              value={record?.status || 'Active'}
              onChange={(e) => setActiveRecord(prev => ({ ...prev, status: e.target.value }))}
              disabled={mode === 'view'}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <MasterLayout
      title="Color Master"
      breadcrumbs="Master / Colors"
      columns={columns}
      data={data}
      onAdd={handleAdd}
      onSave={handleSave}
      isModalOpen={modalOpen}
      onModalClose={() => setModalOpen(false)}
      activeRecord={activeRecord}
      modalMode={modalMode}
      renderModalContent={renderModalContent}
    />
  );
}
