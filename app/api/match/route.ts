import { NextRequest, NextResponse } from 'next/server';
import { buildPackages } from '@/lib/match';
import type { MatchRequest } from '@/lib/types';

export async function POST(req: NextRequest){
  try{
    const body = (await req.json()) as MatchRequest;
    if(!body?.destinationCity || !body?.nights || !body?.groupSize){
      return NextResponse.json({ error: 'destinationCity, nights, groupSize are required' }, { status: 400 });
    }
    const pkgs = buildPackages(body);
    return NextResponse.json({ packages: pkgs }, { status: 200 });
  }catch(e:any){
    return NextResponse.json({ error: e?.message || 'unknown error' }, { status: 500 });
  }
}
