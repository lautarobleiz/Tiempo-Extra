export type Match = {
        id: number;
        league_id: number; 
        away_team_id: number;
        away_team: string; 
        away_score: number; 
        current_minute: number; 
        event_date: string; 
        extra_time_score: number; 
        home_team_id: number;
        home_team: string;
        home_score: number;
        status: string;
}

export type MatchPlayoff = {
        id: number;
        league_id: number; 
        away_team_id: number;
        away_team: string; 
        away_score: number; 
        home_team_id: number;
        home_team: string;
        home_score: number;
        stage: string;
}

export type Team = {
        team_id: number;
        position: number;
        team_name: string;
        pts: number;
        played: number;
        won: number;
        drawn: number;
        lost: number;
        gf: number;
        ga: number;
        gd: number;
        form: string;
}

export type Goal = {
        player: string;
        minute: number;
        is_home: boolean;
}